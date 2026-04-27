using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class HesapPlanConfiguration : IEntityTypeConfiguration<HesapPlan>
{
    public void Configure(EntityTypeBuilder<HesapPlan> builder)
    {
        builder.ToTable("HesapPlanlari");
        builder.HasIndex(x => x.HesapKodu).IsUnique();
        builder.HasIndex(x => x.UstHesapId);
        builder.Property(x => x.HesapKodu).HasMaxLength(50).IsRequired();
        builder.Property(x => x.HesapAdi).HasMaxLength(200).IsRequired();
        builder.Property(x => x.HesapTipi).HasMaxLength(50).IsRequired();
        builder.Property(x => x.ParaBirimiKodu).HasMaxLength(10);
        builder.Property(x => x.KontrolHesabiMi).HasDefaultValue(false);
        builder.HasOne(x => x.UstHesap).WithMany(h => h.AltHesaplar).HasForeignKey(x => x.UstHesapId).OnDelete(DeleteBehavior.Restrict);
    }
}
