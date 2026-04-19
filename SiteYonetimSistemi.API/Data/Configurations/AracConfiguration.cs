using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class AracConfiguration : IEntityTypeConfiguration<Arac>
{
    public void Configure(EntityTypeBuilder<Arac> builder)
    {
        builder.ToTable("Araclar");
        builder.HasIndex(x => x.Plaka).IsUnique();
        builder.HasIndex(x => x.SakinId);
        builder.HasIndex(x => x.BirimId);
        builder.HasIndex(x => x.AtanmisParkId);
        builder.Property(x => x.Plaka).HasMaxLength(20).IsRequired();
        builder.Property(x => x.Marka).HasMaxLength(50);
        builder.Property(x => x.Model).HasMaxLength(50);
        builder.Property(x => x.Renk).HasMaxLength(30);
        builder.Property(x => x.AracTipi).HasMaxLength(20).HasDefaultValue("araba");
        builder.Property(x => x.RfidEtiket).HasMaxLength(100);
        builder.Property(x => x.HgsEtiket).HasMaxLength(100);
        builder.Property(x => x.AktifMi).HasDefaultValue(true);
        builder.HasOne(x => x.Sakin).WithMany(s => s.Araclar).HasForeignKey(x => x.SakinId).OnDelete(DeleteBehavior.Cascade);
        builder.HasOne(x => x.Birim).WithMany().HasForeignKey(x => x.BirimId).OnDelete(DeleteBehavior.SetNull);
    }
}
