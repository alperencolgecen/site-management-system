using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class SakinConfiguration : IEntityTypeConfiguration<Sakin>
{
    public void Configure(EntityTypeBuilder<Sakin> builder)
    {
        builder.ToTable("Sakinler");
        builder.HasIndex(x => x.TCKimlikNo).IsUnique();
        builder.HasIndex(x => x.KullaniciId);
        builder.HasIndex(x => x.Eposta);
        builder.Property(x => x.Ad).HasMaxLength(100).IsRequired();
        builder.Property(x => x.Soyad).HasMaxLength(100).IsRequired();
        builder.Property(x => x.TCKimlikNo).HasMaxLength(11);
        builder.Property(x => x.Telefon).HasMaxLength(20);
        builder.Property(x => x.Eposta).HasMaxLength(255);
        builder.Property(x => x.AcilTelefon).HasMaxLength(20);
        builder.Property(x => x.Uyruk).HasMaxLength(10).HasDefaultValue("TR");
        builder.Property(x => x.FotoUrl).HasMaxLength(500);
        builder.Property(x => x.Notlar).HasMaxLength(2000);
    }
}
