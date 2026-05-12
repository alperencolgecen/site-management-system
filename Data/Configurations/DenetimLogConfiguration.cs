using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Sistem;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class DenetimLogConfiguration : IEntityTypeConfiguration<DenetimLog>
{
    public void Configure(EntityTypeBuilder<DenetimLog> builder)
    {
        builder.ToTable("DenetimLoglari");
        builder.HasIndex(x => x.SiteId);
        builder.HasIndex(x => x.KullaniciId);
        builder.HasIndex(x => x.ZamanDamgasi);
        builder.Property(x => x.Eylem).HasMaxLength(50).IsRequired();
        builder.Property(x => x.VarlikAd).HasMaxLength(100).IsRequired();
        builder.Property(x => x.VarlikId).HasMaxLength(50);
        builder.Property(x => x.EskiDegerler).HasMaxLength(4000);
        builder.Property(x => x.YeniDegerler).HasMaxLength(4000);
        builder.Property(x => x.DegisenAlanlar).HasMaxLength(1000);
        builder.Property(x => x.IpAdresi).HasMaxLength(50);
        builder.Property(x => x.SiteId).IsRequired();
        builder.Property(x => x.KullaniciId).IsRequired();
        builder.Property(x => x.ZamanDamgasi).IsRequired();
    }
}
