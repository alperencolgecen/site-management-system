using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.TeknikBakim;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class BakimKategoriConfiguration : IEntityTypeConfiguration<BakimKategori>
{
    public void Configure(EntityTypeBuilder<BakimKategori> builder)
    {
        builder.ToTable("BakimKategorileri");
        builder.HasIndex(x => x.SiteId);
        builder.Property(x => x.KategoriAdi).HasMaxLength(100).IsRequired();
        builder.HasOne(x => x.Site).WithMany().HasForeignKey(x => x.SiteId).OnDelete(DeleteBehavior.Cascade);
    }
}
