using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace SiteYonetimSistemi.API.Migrations
{
    /// <inheritdoc />
    public partial class AddMissingIndexes : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameIndex(
                name: "IX_IOTCihazlar_OrtakAlanId",
                table: "IOTCihazlar",
                newName: "IX_IOTCihazlari_OrtakAlan");

            migrationBuilder.RenameIndex(
                name: "IX_IOTCihazlar_MacAdres",
                table: "IOTCihazlar",
                newName: "IX_IOTCihazlari_MacAdres");

            migrationBuilder.RenameIndex(
                name: "IX_GirisKayitlari_OlayZamani",
                table: "GirisKayitlari",
                newName: "IX_GirisKayitlari_Zaman");

            migrationBuilder.CreateIndex(
                name: "IX_IOTCihazlari_Aktif",
                table: "IOTCihazlar",
                column: "AktifMi");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_IOTCihazlari_Aktif",
                table: "IOTCihazlar");

            migrationBuilder.RenameIndex(
                name: "IX_IOTCihazlari_OrtakAlan",
                table: "IOTCihazlar",
                newName: "IX_IOTCihazlar_OrtakAlanId");

            migrationBuilder.RenameIndex(
                name: "IX_IOTCihazlari_MacAdres",
                table: "IOTCihazlar",
                newName: "IX_IOTCihazlar_MacAdres");

            migrationBuilder.RenameIndex(
                name: "IX_GirisKayitlari_Zaman",
                table: "GirisKayitlari",
                newName: "IX_GirisKayitlari_OlayZamani");
        }
    }
}
