using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace EventManagement.Api.Migrations;

/// <inheritdoc />
public partial class _20261128215608_AddEntityRelationships : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateIndex(
            name: "IX_Users_RoleId",
            table: "Users",
            column: "RoleId");

        migrationBuilder.CreateIndex(
            name: "IX_Events_OrganiserId",
            table: "Events",
            column: "OrganiserId");

        migrationBuilder.CreateIndex(
            name: "IX_Bookings_EventId",
            table: "Bookings",
            column: "EventId");

        migrationBuilder.CreateIndex(
            name: "IX_Bookings_UserId",
            table: "Bookings",
            column: "UserId");

        migrationBuilder.AddForeignKey(
            name: "FK_Bookings_Events_EventId",
            table: "Bookings",
            column: "EventId",
            principalTable: "Events",
            principalColumn: "Id",
            onDelete: ReferentialAction.Restrict);

        migrationBuilder.AddForeignKey(
            name: "FK_Bookings_Users_UserId",
            table: "Bookings",
            column: "UserId",
            principalTable: "Users",
            principalColumn: "Id",
            onDelete: ReferentialAction.Restrict);

        migrationBuilder.AddForeignKey(
            name: "FK_Events_Users_OrganiserId",
            table: "Events",
            column: "OrganiserId",
            principalTable: "Users",
            principalColumn: "Id",
            onDelete: ReferentialAction.Restrict);

        migrationBuilder.AddForeignKey(
            name: "FK_Users_Roles_RoleId",
            table: "Users",
            column: "RoleId",
            principalTable: "Roles",
            principalColumn: "Id",
            onDelete: ReferentialAction.Restrict);
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropForeignKey(
            name: "FK_Bookings_Events_EventId",
            table: "Bookings");

        migrationBuilder.DropForeignKey(
            name: "FK_Bookings_Users_UserId",
            table: "Bookings");

        migrationBuilder.DropForeignKey(
            name: "FK_Events_Users_OrganiserId",
            table: "Events");

        migrationBuilder.DropForeignKey(
            name: "FK_Users_Roles_RoleId",
            table: "Users");

        migrationBuilder.DropIndex(
            name: "IX_Users_RoleId",
            table: "Users");

        migrationBuilder.DropIndex(
            name: "IX_Events_OrganiserId",
            table: "Events");

        migrationBuilder.DropIndex(
            name: "IX_Bookings_EventId",
            table: "Bookings");

        migrationBuilder.DropIndex(
            name: "IX_Bookings_UserId",
            table: "Bookings");
    }
}
