using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class YetkiConfiguration : IEntityTypeConfiguration<Yetki>
{
    public void Configure(EntityTypeBuilder<Yetki> builder)
    {
        builder.ToTable("Yetkiler");
        builder.HasIndex(x => new { x.Modul, x.Eylem, x.Kaynak }).IsUnique();
        builder.Property(x => x.Modul).HasMaxLength(100).IsRequired();
        builder.Property(x => x.Eylem).HasMaxLength(50).IsRequired();
        builder.Property(x => x.Kaynak).HasMaxLength(100).IsRequired();
        builder.Property(x => x.Aciklama).HasMaxLength(255);
    }
}
