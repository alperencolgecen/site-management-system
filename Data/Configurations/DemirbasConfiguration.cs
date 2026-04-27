using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.TeknikBakim;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class DemirbasConfiguration : IEntityTypeConfiguration<Demirbas>
{
    public void Configure(EntityTypeBuilder<Demirbas> builder)
    {
        builder.ToTable("Demirbaslar");
        builder.HasIndex(x => x.SiteId);
        builder.HasIndex(x => x.OrtakAlanId);
        builder.Property(x => x.DemirbasAdi).HasMaxLength(200).IsRequired();
        builder.Property(x => x.Kategori).HasMaxLength(50);
        builder.Property(x => x.SeriNumarasi).HasMaxLength(100);
        builder.Property(x => x.Marka).HasMaxLength(100);
        builder.Property(x => x.Model).HasMaxLength(100);
        builder.Property(x => x.MevcutKonum).HasMaxLength(200);
        builder.Property(x => x.SatinAlmaFiyati).HasColumnType("decimal(18,2)");
        builder.Property(x => x.AmortismanOrani).HasColumnType("decimal(5,2)");
        builder.Property(x => x.DefterDegeri).HasColumnType("decimal(18,2)");
        builder.HasOne(x => x.Site).WithMany().HasForeignKey(x => x.SiteId).OnDelete(DeleteBehavior.Cascade);
        builder.HasOne(x => x.OrtakAlan).WithMany().HasForeignKey(x => x.OrtakAlanId).OnDelete(DeleteBehavior.SetNull);
    }
}
