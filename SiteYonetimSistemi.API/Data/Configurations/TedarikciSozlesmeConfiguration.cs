using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class TedarikciSozlesmeConfiguration : IEntityTypeConfiguration<TedarikciSozlesme>
{
    public void Configure(EntityTypeBuilder<TedarikciSozlesme> builder)
    {
        builder.ToTable("TedarikciSozlesmeleri");
        builder.HasIndex(x => x.TedarikciId);
        builder.HasIndex(x => x.SiteId);
        builder.Property(x => x.SozlesmeTipi).HasMaxLength(50);
        builder.Property(x => x.AylikUcret).HasColumnType("decimal(18,2)");
        builder.Property(x => x.SozlesmeDosyaUrl).HasMaxLength(500);
        builder.HasOne(x => x.Tedarikci).WithMany().HasForeignKey(x => x.TedarikciId).OnDelete(DeleteBehavior.Cascade);
        builder.HasOne(x => x.Site).WithMany().HasForeignKey(x => x.SiteId).OnDelete(DeleteBehavior.Cascade);
    }
}
