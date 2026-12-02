using WolfX.Application.DTOs;
using WolfX.Application.Interfaces;
using WolfX.Domain.Entities;
using WolfX.Domain.Exceptions;

namespace WolfX.Application.Services;

public sealed class AuthService(
    IAuthRepository authRepository,
    IPasswordHasher passwordHasher,
    IJwtTokenService jwtTokenService) : IAuthService
{
    public async Task<AuthResult> LoginAsync(LoginRequest request, CancellationToken ct = default)
    {
        var normalizedEmail = request.Email.Trim().ToLowerInvariant();
        var user = await authRepository.GetByEmailAsync(normalizedEmail, ct);

        if (user is null || !passwordHasher.VerifyPassword(request.Password, user.PasswordHash))
        {
            throw new UnauthorizedException("Invalid email or password.");
        }

        return await IssueTokenPairAsync(user, ct);
    }

    public async Task<AuthResult> RefreshAsync(string? refreshToken, CancellationToken ct = default)
    {
        if (string.IsNullOrWhiteSpace(refreshToken))
        {
            throw new UnauthorizedException("Refresh token is missing.");
        }

        var tokenHash = jwtTokenService.HashToken(refreshToken);
        var stored = await authRepository.GetRefreshTokenByHashAsync(tokenHash, ct);

        if (stored is null)
        {
            throw new UnauthorizedException("Invalid refresh token.");
        }

        if (!stored.IsActive)
        {
            // Token reuse detection: revoke all active tokens for this user if a revoked token is replayed
            if (stored.RevokedAt is not null)
            {
                await authRepository.RevokeAllUserTokensAsync(stored.AdminUserId, ct);
            }
            throw new UnauthorizedException("Refresh token has expired or been revoked.");
        }

        var (accessToken, accessExpiresAt) = jwtTokenService.GenerateAccessToken(stored.AdminUser);
        var (newRawRefresh, newHash, refreshExpiresAt) = jwtTokenService.GenerateRefreshToken();

        await authRepository.RevokeRefreshTokenAsync(stored, newHash, ct);

        var replacement = new RefreshToken
        {
            Id = Guid.NewGuid(),
            AdminUserId = stored.AdminUserId,
            TokenHash = newHash,
            ExpiresAt = refreshExpiresAt,
            CreatedAt = DateTime.UtcNow
        };

        await authRepository.AddRefreshTokenAsync(replacement, ct);

        var response = new AuthResponse(accessToken, accessExpiresAt, stored.AdminUser.ToDto());
        return new AuthResult(response, newRawRefresh, refreshExpiresAt);
    }

    public async Task LogoutAsync(string? refreshToken, CancellationToken ct = default)
    {
        if (string.IsNullOrWhiteSpace(refreshToken))
        {
            return;
        }

        var tokenHash = jwtTokenService.HashToken(refreshToken);
        var stored = await authRepository.GetRefreshTokenByHashAsync(tokenHash, ct);

        if (stored is not null && stored.RevokedAt is null)
        {
            await authRepository.RevokeRefreshTokenAsync(stored, ct: ct);
        }
    }

    public async Task<AdminUserDto> GetCurrentUserAsync(Guid userId, CancellationToken ct = default)
    {
        var user = await authRepository.GetByIdAsync(userId, ct)
            ?? throw new UnauthorizedException("Admin account not found.");
        return user.ToDto();
    }

    private async Task<AuthResult> IssueTokenPairAsync(AdminUser user, CancellationToken ct)
    {
        var (accessToken, accessExpiresAt) = jwtTokenService.GenerateAccessToken(user);
        var (rawRefresh, refreshHash, refreshExpiresAt) = jwtTokenService.GenerateRefreshToken();

        var refreshTokenEntity = new RefreshToken
        {
            Id = Guid.NewGuid(),
            AdminUserId = user.Id,
            TokenHash = refreshHash,
            ExpiresAt = refreshExpiresAt,
            CreatedAt = DateTime.UtcNow
        };

        await authRepository.AddRefreshTokenAsync(refreshTokenEntity, ct);

        var response = new AuthResponse(accessToken, accessExpiresAt, user.ToDto());
        return new AuthResult(response, rawRefresh, refreshExpiresAt);
    }
}
