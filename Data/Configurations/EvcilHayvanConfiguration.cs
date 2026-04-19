using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class EvcilHayvanConfiguration : IEntityTypeConfiguration<EvcilHayvan>
{
    public void Configure(EntityTypeBuilder<EvcilHayvan> builder)
    {
        builder.ToTable("EvcilHayvanlar");
        builder.HasIndex(x => x.SakinId);
        builder.HasIndex(x => x.BirimId);
        builder.HasIndex(x => x.CipNumarasi).IsUnique();
        builder.Property(x => x.HayvanAdi).HasMaxLength(100).IsRequired();
        builder.Property(x => x.Tur).HasMaxLength(50);
        builder.Property(x => x.Cins).HasMaxLength(50);
        builder.Property(x => x.CipNumarasi).HasMaxLength(50);
        builder.Property(x => x.FotoUrl).HasMaxLength(500);
        builder.HasOne(x => x.Sakin).WithMany(s => s.EvcilHayvanlar).HasForeignKey(x => x.SakinId).OnDelete(DeleteBehavior.Cascade);
        builder.HasOne(x => x.Birim).WithMany().HasForeignKey(x => x.BirimId).OnDelete(DeleteBehavior.Cascade);
    }
}
