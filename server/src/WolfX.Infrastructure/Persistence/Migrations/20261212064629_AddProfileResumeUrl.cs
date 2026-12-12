using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace WolfX.Infrastructure.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class AddProfileResumeUrl : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "ResumeUrl",
                table: "profiles",
                type: "character varying(500)",
                maxLength: 500,
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ResumeUrl",
                table: "profiles");
        }
    }
}
