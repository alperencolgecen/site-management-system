using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Enerji;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class EnerjiSayacConfiguration : IEntityTypeConfiguration<EnerjiSayac>
{
    public void Configure(EntityTypeBuilder<EnerjiSayac> builder)
    {
        builder.ToTable("EnerjiSayaclari");
        builder.HasIndex(x => x.BirimId);
        builder.HasIndex(x => x.OrtakAlanId);
        builder.HasIndex(x => x.SayacSeriNo).IsUnique();
        builder.Property(x => x.SayacTipi).HasMaxLength(50).IsRequired();
        builder.Property(x => x.SayacSeriNo).HasMaxLength(100).IsRequired();
        builder.Property(x => x.SonOkumaDegeri).HasColumnType("decimal(18,4)");
    }
}
