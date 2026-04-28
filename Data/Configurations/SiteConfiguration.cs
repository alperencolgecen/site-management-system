using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class SiteConfiguration : IEntityTypeConfiguration<Site>
{
    public void Configure(EntityTypeBuilder<Site> builder)
    {
        builder.ToTable("Siteler");
        builder.Property(x => x.SiteAdi).HasMaxLength(200).IsRequired();
        builder.Property(x => x.KoordinatEnlem).HasColumnType("decimal(10,7)");
        builder.Property(x => x.KoordinatBoylam).HasColumnType("decimal(10,7)");
    }
}
