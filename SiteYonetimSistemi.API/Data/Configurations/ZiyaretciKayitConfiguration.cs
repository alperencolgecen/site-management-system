using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Guvenlik;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class ZiyaretciKayitConfiguration : IEntityTypeConfiguration<ZiyaretciKayit>
{
    public void Configure(EntityTypeBuilder<ZiyaretciKayit> builder)
    {
        builder.ToTable("ZiyaretciKayitlari");
        builder.HasIndex(x => x.SiteId);
        builder.HasIndex(x => x.EvSahibiBirimId);
        builder.HasIndex(x => x.GirisZamani);
        builder.Property(x => x.ZiyaretciAd).HasMaxLength(100).IsRequired();
        builder.Property(x => x.ZiyaretciTCKimlik).HasMaxLength(11);
        builder.Property(x => x.ZiyaretciTelefon).HasMaxLength(20);
        builder.Property(x => x.AracPlaka).HasMaxLength(20);
        builder.Property(x => x.ZiyaretAmaci).HasMaxLength(200);
        builder.Property(x => x.Notlar).HasMaxLength(1000);
    }
}
