FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY WolfX.slnx ./
COPY src/WolfX.Domain/WolfX.Domain.csproj src/WolfX.Domain/
COPY src/WolfX.Application/WolfX.Application.csproj src/WolfX.Application/
COPY src/WolfX.Infrastructure/WolfX.Infrastructure.csproj src/WolfX.Infrastructure/
COPY src/WolfX.Api/WolfX.Api.csproj src/WolfX.Api/

RUN dotnet restore WolfX.slnx

COPY src/ src/
RUN dotnet publish src/WolfX.Api/WolfX.Api.csproj -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
COPY --from=build /app/publish .

ENV ASPNETCORE_URLS=http://+:8080
EXPOSE 8080

ENTRYPOINT ["dotnet", "WolfX.Api.dll"]
