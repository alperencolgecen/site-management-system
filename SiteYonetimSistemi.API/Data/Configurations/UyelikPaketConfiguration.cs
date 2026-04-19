using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Rezervasyon;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class UyelikPaketConfiguration : IEntityTypeConfiguration<UyelikPaket>
{
    public void Configure(EntityTypeBuilder<UyelikPaket> builder)
    {
        builder.ToTable("UyelikPaketleri");
        builder.HasIndex(x => x.SiteId);
        builder.Property(x => x.PaketAdi).HasMaxLength(100).IsRequired();
        builder.Property(x => x.Fiyat).HasColumnType("decimal(18,2)").IsRequired();
        builder.Property(x => x.Tesisler).HasMaxLength(500);
        builder.Property(x => x.AktifMi).HasDefaultValue(true);
        builder.HasOne(x => x.Site).WithMany().HasForeignKey(x => x.SiteId).OnDelete(DeleteBehavior.Cascade);
    }
}
