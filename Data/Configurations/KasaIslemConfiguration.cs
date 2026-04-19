using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class KasaIslemConfiguration : IEntityTypeConfiguration<KasaIslem>
{
    public void Configure(EntityTypeBuilder<KasaIslem> builder)
    {
        builder.ToTable("KasaIslemleri");
        builder.HasIndex(x => x.KasaSandikId);
        builder.HasIndex(x => x.IslemTarihi);
        builder.Property(x => x.IslemTipi).HasMaxLength(50).IsRequired();
        builder.Property(x => x.Tutar).HasColumnType("decimal(18,2)").IsRequired();
        builder.Property(x => x.Aciklama).HasMaxLength(500);
        builder.HasOne(x => x.KasaSandik).WithMany().HasForeignKey(x => x.KasaSandikId).OnDelete(DeleteBehavior.Cascade);
    }
}
