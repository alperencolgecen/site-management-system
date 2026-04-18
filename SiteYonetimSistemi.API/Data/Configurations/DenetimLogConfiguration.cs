using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Sistem;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class DenetimLogConfiguration : IEntityTypeConfiguration<DenetimLog>
{
    public void Configure(EntityTypeBuilder<DenetimLog> builder)
    {
        builder.HasIndex(x => x.ZamanDamgasi);
    }
}
