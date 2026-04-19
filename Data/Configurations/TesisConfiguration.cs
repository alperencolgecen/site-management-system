using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Rezervasyon;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class TesisConfiguration : IEntityTypeConfiguration<Tesis>
{
    public void Configure(EntityTypeBuilder<Tesis> builder)
    {
        builder.ToTable("Tesisler");
        builder.HasIndex(x => x.SiteId);
        builder.Property(x => x.TesisAdi).HasMaxLength(200).IsRequired();
        builder.Property(x => x.TesisTipi).HasMaxLength(50);
        builder.Property(x => x.AlanM2).HasColumnType("decimal(10,2)");
        builder.Property(x => x.GunlukUcret).HasColumnType("decimal(18,2)");
        builder.Property(x => x.Kurallar).HasMaxLength(2000);
        builder.Property(x => x.RezervasyonGerekliMi).HasDefaultValue(true);
        builder.Property(x => x.AktifMi).HasDefaultValue(true);
        builder.HasOne(x => x.Site).WithMany().HasForeignKey(x => x.SiteId).OnDelete(DeleteBehavior.Cascade);
    }
}
