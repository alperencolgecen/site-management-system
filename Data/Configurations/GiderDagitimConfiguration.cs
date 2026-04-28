using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class GiderDagitimConfiguration : IEntityTypeConfiguration<GiderDagitim>
{
    public void Configure(EntityTypeBuilder<GiderDagitim> builder)
    {
        builder.ToTable("GiderDagitimlari");
        builder.HasIndex(x => x.GiderId);
        builder.HasIndex(x => x.BirimId);
        builder.Property(x => x.DagitimOrani).HasColumnType("decimal(5,2)").IsRequired();
        builder.Property(x => x.DagitimTutari).HasColumnType("decimal(18,2)").IsRequired();
        builder.HasOne(x => x.Gider).WithMany().HasForeignKey(x => x.GiderId).OnDelete(DeleteBehavior.Cascade);
    }
}
