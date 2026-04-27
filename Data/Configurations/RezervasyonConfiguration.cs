using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Rezervasyon;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class RezervasyonConfiguration : IEntityTypeConfiguration<Rezervasyon>
{
    public void Configure(EntityTypeBuilder<Rezervasyon> builder)
    {
        builder.ToTable("Rezervasyonlar");
        builder.HasIndex(x => x.SiteId);
        builder.HasIndex(x => x.TesisId);
        builder.HasIndex(x => x.SakinId);
        builder.HasIndex(x => new { x.TesisId, x.RezervasyonTarihi, x.BaslangicSaati, x.BitisSaati });
        builder.Property(x => x.Durum).HasMaxLength(20).HasDefaultValue("onaylandi");
        builder.Property(x => x.IptalSebebi).HasMaxLength(500);
        builder.Property(x => x.Notlar).HasMaxLength(1000);
        builder.HasOne(x => x.Tesis).WithMany().HasForeignKey(x => x.TesisId).OnDelete(DeleteBehavior.Cascade);
        builder.HasOne(x => x.Sakin).WithMany().HasForeignKey(x => x.SakinId).OnDelete(DeleteBehavior.Cascade);
    }
}
