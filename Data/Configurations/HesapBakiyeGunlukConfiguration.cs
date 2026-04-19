using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class HesapBakiyeGunlukConfiguration : IEntityTypeConfiguration<HesapBakiyeGunluk>
{
    public void Configure(EntityTypeBuilder<HesapBakiyeGunluk> builder)
    {
        builder.HasIndex(x => new { x.HesapId, x.BakiyeTarihi }).IsUnique();
        builder.Property(x => x.BorcTutar).HasColumnType("decimal(12,2)").IsRequired();
        builder.Property(x => x.AlacakTutar).HasColumnType("decimal(12,2)").IsRequired();
    }
}
