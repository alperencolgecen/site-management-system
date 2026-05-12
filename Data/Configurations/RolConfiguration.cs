using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class RolConfiguration : IEntityTypeConfiguration<Rol>
{
    public void Configure(EntityTypeBuilder<Rol> builder)
    {
        builder.ToTable("Roller");
        builder.HasIndex(x => x.RolAdi).IsUnique();
        builder.Property(x => x.RolAdi).HasMaxLength(100).IsRequired();
        builder.Property(x => x.Aciklama).HasMaxLength(255);
        builder.Property(x => x.SistemRolumu).HasDefaultValue(false);
    }
}
