using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class GiderKategoriConfiguration : IEntityTypeConfiguration<GiderKategori>
{
    public void Configure(EntityTypeBuilder<GiderKategori> builder)
    {
        builder.ToTable("GiderKategorileri");
        builder.HasIndex(x => x.SiteId);
        builder.HasIndex(x => x.UstId);
        builder.Property(x => x.KategoriAdi).HasMaxLength(100).IsRequired();
        builder.Property(x => x.Kod).HasMaxLength(50);
        builder.HasOne(x => x.Site).WithMany().HasForeignKey(x => x.SiteId).OnDelete(DeleteBehavior.Cascade);
        builder.HasOne(x => x.UstKategori).WithMany(k => k.AltKategoriler).HasForeignKey(x => x.UstId).OnDelete(DeleteBehavior.Restrict);
    }
}
