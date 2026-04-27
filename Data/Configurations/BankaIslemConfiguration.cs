using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class BankaIslemConfiguration : IEntityTypeConfiguration<BankaIslem>
{
    public void Configure(EntityTypeBuilder<BankaIslem> builder)
    {
        builder.ToTable("BankaIslemleri");
        builder.HasIndex(x => x.BankaHesapId);
        builder.HasIndex(x => x.IslemTarihi);
        builder.Property(x => x.IslemTipi).HasMaxLength(50).IsRequired();
        builder.Property(x => x.Tutar).HasColumnType("decimal(18,2)").IsRequired();
        builder.Property(x => x.Aciklama).HasMaxLength(500);
        builder.Property(x => x.ReferansNumarasi).HasMaxLength(100);
        builder.Property(x => x.KarsiHesapIban).HasMaxLength(34);
        builder.HasOne(x => x.BankaHesap).WithMany().HasForeignKey(x => x.BankaHesapId).OnDelete(DeleteBehavior.Cascade);
    }
}
