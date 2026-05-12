using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class DepoConfiguration : IEntityTypeConfiguration<Depo>
{
    public void Configure(EntityTypeBuilder<Depo> builder)
    {
        builder.ToTable("Depolar");
        builder.HasIndex(x => x.SiteId);
        builder.HasIndex(x => x.BlokId);
        builder.HasIndex(x => x.AtanmisBirimId);
        builder.Property(x => x.DepoNo).HasMaxLength(50).IsRequired();
        builder.Property(x => x.AlanM2).HasColumnType("decimal(10,2)");
        builder.HasOne(x => x.Site).WithMany().HasForeignKey(x => x.SiteId).OnDelete(DeleteBehavior.Cascade);
        builder.HasOne(x => x.Blok).WithMany().HasForeignKey(x => x.BlokId).OnDelete(DeleteBehavior.SetNull);
        builder.HasOne(x => x.AtanmisBirim).WithMany().HasForeignKey(x => x.AtanmisBirimId).OnDelete(DeleteBehavior.SetNull);
    }
}
