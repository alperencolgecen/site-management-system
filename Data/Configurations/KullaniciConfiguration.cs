using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class KullaniciConfiguration : IEntityTypeConfiguration<Kullanici>
{
    public void Configure(EntityTypeBuilder<Kullanici> builder)
    {
        builder.ToTable("Kullanicilar");
        builder.HasIndex(x => x.Eposta).IsUnique();
        builder.HasIndex(x => x.TCKimlikNo).IsUnique();
        builder.Property(x => x.Eposta).HasMaxLength(255).IsRequired();
        builder.Property(x => x.Telefon).HasMaxLength(20);
        builder.Property(x => x.SifreHash).HasMaxLength(500).IsRequired();
        builder.Property(x => x.Ad).HasMaxLength(100).IsRequired();
        builder.Property(x => x.Soyad).HasMaxLength(100).IsRequired();
        builder.Property(x => x.TCKimlikNo).HasMaxLength(11);
        builder.Property(x => x.AvatarUrl).HasMaxLength(500);
        builder.Property(x => x.TercihEdilenDil).HasMaxLength(10).HasDefaultValue("tr");
        builder.Property(x => x.AktifMi).HasDefaultValue(true);
    }
}
