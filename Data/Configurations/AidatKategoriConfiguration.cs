using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class AidatKategoriConfiguration : IEntityTypeConfiguration<AidatKategori>
{
    public void Configure(EntityTypeBuilder<AidatKategori> builder)
    {
        builder.ToTable("AidatKategorileri");
        builder.HasIndex(x => x.SiteId);
        builder.Property(x => x.KategoriAdi).HasMaxLength(100).IsRequired();
        builder.Property(x => x.Kod).HasMaxLength(50);
        builder.Property(x => x.TekrarlayanMi).HasDefaultValue(true);
        builder.HasOne(x => x.Site).WithMany().HasForeignKey(x => x.SiteId).OnDelete(DeleteBehavior.Cascade);
    }
}
