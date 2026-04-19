using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class ErisimKartiConfiguration : IEntityTypeConfiguration<ErisimKarti>
{
    public void Configure(EntityTypeBuilder<ErisimKarti> builder)
    {
        builder.ToTable("ErisimKartlari");
        builder.HasIndex(x => x.KartUID).IsUnique();
        builder.HasIndex(x => x.SakinId);
        builder.Property(x => x.KartUID).HasMaxLength(100).IsRequired();
        builder.Property(x => x.KartTipi).HasMaxLength(50).IsRequired();
        builder.Property(x => x.GecerlilikBaslangic).IsRequired();
        builder.Property(x => x.EngelliMi).HasDefaultValue(false);
        builder.Property(x => x.EngellemeSebebi).HasMaxLength(500);
        builder.HasOne(x => x.Sakin).WithMany(s => s.ErisimKartlari).HasForeignKey(x => x.SakinId).OnDelete(DeleteBehavior.Cascade);
    }
}
