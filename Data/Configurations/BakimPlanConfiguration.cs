using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.TeknikBakim;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class BakimPlanConfiguration : IEntityTypeConfiguration<BakimPlan>
{
    public void Configure(EntityTypeBuilder<BakimPlan> builder)
    {
        builder.ToTable("BakimPlanlari");
        builder.HasIndex(x => x.SiteId);
        builder.HasIndex(x => x.DemirbasId);
        builder.Property(x => x.PlanAdi).HasMaxLength(200).IsRequired();
        builder.Property(x => x.EkipmanTipi).HasMaxLength(50);
        builder.Property(x => x.FrekansTipi).HasMaxLength(20).IsRequired();
        builder.Property(x => x.TahminiMaliyet).HasColumnType("decimal(18,2)");
        builder.Property(x => x.KontrolListesi).HasMaxLength(2000);
        builder.Property(x => x.AktifMi).HasDefaultValue(true);
        builder.HasOne(x => x.Site).WithMany().HasForeignKey(x => x.SiteId).OnDelete(DeleteBehavior.Cascade);
        builder.HasOne(x => x.Tedarikci).WithMany().HasForeignKey(x => x.AtananTedarikci).OnDelete(DeleteBehavior.SetNull);
    }
}
