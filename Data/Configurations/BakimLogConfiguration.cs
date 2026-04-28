using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.TeknikBakim;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class BakimLogConfiguration : IEntityTypeConfiguration<BakimLog>
{
    public void Configure(EntityTypeBuilder<BakimLog> builder)
    {
        builder.ToTable("BakimLoglari");
        builder.HasIndex(x => x.PlanId);
        builder.HasIndex(x => x.YapilmaTarihi);
        builder.Property(x => x.GerceklesenMaliyet).HasColumnType("decimal(18,2)");
        builder.Property(x => x.Sonuc).HasMaxLength(50).HasDefaultValue("tamamlandi");
        builder.Property(x => x.Notlar).HasMaxLength(2000);
        builder.Property(x => x.EkDosyaUrl).HasMaxLength(500);
    }
}
