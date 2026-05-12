using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class EtapConfiguration : IEntityTypeConfiguration<Etap>
{
    public void Configure(EntityTypeBuilder<Etap> builder)
    {
        builder.ToTable("Etaplar");
        builder.HasIndex(x => new { x.SiteId, x.EtapNo }).IsUnique();
        builder.HasIndex(x => x.SiteId);
        builder.Property(x => x.EtapAdi).HasMaxLength(100).IsRequired();
        builder.Property(x => x.EtapNo).IsRequired();
        builder.Property(x => x.ToplamBlokSayisi).IsRequired(false);
        builder.Property(x => x.Notlar).HasMaxLength(1000);
        builder.HasOne(x => x.Site).WithMany(s => s.Etaplar).HasForeignKey(x => x.SiteId).OnDelete(DeleteBehavior.Cascade);
    }
}
