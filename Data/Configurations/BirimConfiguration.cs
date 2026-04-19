using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class BirimConfiguration : IEntityTypeConfiguration<Birim>
{
    public void Configure(EntityTypeBuilder<Birim> builder)
    {
        builder.ToTable("Birimler");
        builder.HasIndex(x => new { x.BlokId, x.BirimNo }).IsUnique();
        builder.HasIndex(x => x.SiteId);
        builder.HasIndex(x => x.BirimTipiId);
        builder.Property(x => x.BirimNo).HasMaxLength(50).IsRequired();
        builder.Property(x => x.BrutAlanM2).HasColumnType("decimal(10,2)");
        builder.Property(x => x.NetAlanM2).HasColumnType("decimal(10,2)");
        builder.Property(x => x.ArsaPayiOrani).HasColumnType("decimal(5,2)");
        builder.Property(x => x.ArsaPayi).HasColumnType("decimal(15,2)");
        builder.Property(x => x.TapuNumarasi).HasMaxLength(100);
        builder.Property(x => x.KadastralParsel).HasMaxLength(100);
        builder.Property(x => x.MeskenDurumu).HasMaxLength(50);
        builder.Property(x => x.Yon).HasMaxLength(20);
        builder.Property(x => x.Durum).HasMaxLength(20).HasDefaultValue("dolu");
        builder.Property(x => x.Notlar).HasMaxLength(1000);
        builder.HasOne(x => x.Blok).WithMany(b => b.Birimler).HasForeignKey(x => x.BlokId).OnDelete(DeleteBehavior.Cascade);
        builder.HasOne(x => x.Site).WithMany(s => s.Birimler).HasForeignKey(x => x.SiteId).OnDelete(DeleteBehavior.Cascade);
        builder.HasOne(x => x.BirimTipi).WithMany(bt => bt.Birimler).HasForeignKey(x => x.BirimTipiId).OnDelete(DeleteBehavior.Restrict);
    }
}
