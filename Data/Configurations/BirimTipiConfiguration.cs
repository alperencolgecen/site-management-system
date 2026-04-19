using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class BirimTipiConfiguration : IEntityTypeConfiguration<BirimTipi>
{
    public void Configure(EntityTypeBuilder<BirimTipi> builder)
    {
        builder.ToTable("BirimTipleri");
        builder.HasIndex(x => x.Kod).IsUnique();
        builder.Property(x => x.Kod).HasMaxLength(50).IsRequired();
        builder.Property(x => x.Etiket).HasMaxLength(100).IsRequired();
    }
}
