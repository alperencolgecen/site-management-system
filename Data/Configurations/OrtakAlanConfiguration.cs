using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class OrtakAlanConfiguration : IEntityTypeConfiguration<OrtakAlan>
{
    public void Configure(EntityTypeBuilder<OrtakAlan> builder)
    {
        builder.ToTable("OrtakAlanlar");
        builder.HasIndex(x => x.SiteId);
        builder.HasIndex(x => x.BlokId);
        builder.HasIndex(x => x.EtapId);
        builder.Property(x => x.AlanAdi).HasMaxLength(200).IsRequired();
        builder.Property(x => x.AlanTipi).HasMaxLength(50).IsRequired();
        builder.Property(x => x.AlanM2).HasColumnType("decimal(10,2)");
        builder.Property(x => x.TeknikOzellikler).HasMaxLength(2000);
        builder.HasOne(x => x.Site).WithMany(s => s.OrtakAlanlar).HasForeignKey(x => x.SiteId).OnDelete(DeleteBehavior.Cascade);
        builder.HasOne(x => x.Blok).WithMany().HasForeignKey(x => x.BlokId).OnDelete(DeleteBehavior.SetNull);
        builder.HasOne(x => x.Etap).WithMany().HasForeignKey(x => x.EtapId).OnDelete(DeleteBehavior.SetNull);
    }
}
