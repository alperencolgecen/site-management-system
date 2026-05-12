using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Guvenlik;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class GirisKayitConfiguration : IEntityTypeConfiguration<GirisKayit>
{
    public void Configure(EntityTypeBuilder<GirisKayit> builder)
    {
        builder.ToTable("GirisKayitlari");
        builder.HasIndex(x => x.KartId);
        builder.HasIndex(x => x.AracId);
        builder.HasIndex(x => x.KapiId);
        builder.HasIndex(x => x.OlayZamani).HasDatabaseName("IX_GirisKayitlari_Zaman");
        builder.Property(x => x.GirisNoktasi).HasMaxLength(100);
        builder.Property(x => x.Yon).HasMaxLength(20);
        builder.Property(x => x.FotoUrl).HasMaxLength(500);
    }
}
