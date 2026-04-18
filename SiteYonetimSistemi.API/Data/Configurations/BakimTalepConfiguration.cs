using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.TeknikBakim;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class BakimTalepConfiguration : IEntityTypeConfiguration<BakimTalep>
{
    public void Configure(EntityTypeBuilder<BakimTalep> builder)
    {
        builder.HasIndex(x => x.TalepNo).IsUnique();
        builder.Property(x => x.TalepNo).HasMaxLength(50).IsRequired();
    }
}
