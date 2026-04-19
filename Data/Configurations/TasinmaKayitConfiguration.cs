using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class TasinmaKayitConfiguration : IEntityTypeConfiguration<TasinmaKayit>
{
    public void Configure(EntityTypeBuilder<TasinmaKayit> builder)
    {
        builder.ToTable("TasinmaKayitlari");
        builder.HasIndex(x => x.BirimId);
        builder.HasIndex(x => x.SakinId);
        builder.Property(x => x.OlayTipi).HasMaxLength(50).IsRequired();
        builder.Property(x => x.Sebep).HasMaxLength(500);
        builder.Property(x => x.Notlar).HasMaxLength(1000);
        builder.HasOne(x => x.Birim).WithMany().HasForeignKey(x => x.BirimId).OnDelete(DeleteBehavior.Cascade);
        builder.HasOne(x => x.Sakin).WithMany().HasForeignKey(x => x.SakinId).OnDelete(DeleteBehavior.Cascade);
    }
}
