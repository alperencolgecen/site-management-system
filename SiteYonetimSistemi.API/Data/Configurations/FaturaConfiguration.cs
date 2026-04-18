using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class FaturaConfiguration : IEntityTypeConfiguration<Fatura>
{
    public void Configure(EntityTypeBuilder<Fatura> builder)
    {
        builder.ToTable("Faturalar");
        builder.Property(x => x.AraToplam).HasColumnType("decimal(12,2)").IsRequired();
        builder.Property(x => x.VergiTutari).HasColumnType("decimal(12,2)").IsRequired();
        builder.Property(x => x.GenelToplam).HasColumnType("decimal(12,2)").IsRequired();
    }
}
