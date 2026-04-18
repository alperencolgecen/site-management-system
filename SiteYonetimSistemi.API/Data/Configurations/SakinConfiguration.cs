using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class SakinConfiguration : IEntityTypeConfiguration<Sakin>
{
    public void Configure(EntityTypeBuilder<Sakin> builder)
    {
        builder.HasIndex(x => x.TCKimlikNo);
        builder.Property(x => x.TCKimlikNo).HasMaxLength(11);
    }
}
