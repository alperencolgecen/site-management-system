using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class OtoparkAlaniConfiguration : IEntityTypeConfiguration<OtoparkAlani>
{
    public void Configure(EntityTypeBuilder<OtoparkAlani> builder)
    {
        builder.ToTable("OtoparkAlanlari");
        builder.HasIndex(x => x.SiteId);
        builder.HasIndex(x => x.BlokId);
        builder.HasIndex(x => x.AtanmisBirimId);
        builder.Property(x => x.ParkNo).HasMaxLength(50).IsRequired();
        builder.Property(x => x.ParkTipi).HasMaxLength(20).HasDefaultValue("acik");
        builder.Property(x => x.ElektrikliSarjVar).HasDefaultValue(false);
        builder.HasOne(x => x.Site).WithMany().HasForeignKey(x => x.SiteId).OnDelete(DeleteBehavior.Cascade);
        builder.HasOne(x => x.Blok).WithMany().HasForeignKey(x => x.BlokId).OnDelete(DeleteBehavior.SetNull);
        builder.HasOne(x => x.AtanmisBirim).WithMany().HasForeignKey(x => x.AtanmisBirimId).OnDelete(DeleteBehavior.SetNull);
    }
}
