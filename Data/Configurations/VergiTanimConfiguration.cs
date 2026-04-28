using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class VergiTanimConfiguration : IEntityTypeConfiguration<VergiTanim>
{
    public void Configure(EntityTypeBuilder<VergiTanim> builder)
    {
        builder.ToTable("VergiTanimlari");
        builder.HasIndex(x => x.VergiAdi).IsUnique();
        builder.Property(x => x.VergiAdi).HasMaxLength(100).IsRequired();
        builder.Property(x => x.VergiOrani).HasColumnType("decimal(5,2)").IsRequired();
        builder.Property(x => x.GeriAlinabilirMi).HasDefaultValue(false);
    }
}
