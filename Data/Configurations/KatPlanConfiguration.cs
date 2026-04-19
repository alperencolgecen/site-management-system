using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class KatPlanConfiguration : IEntityTypeConfiguration<KatPlan>
{
    public void Configure(EntityTypeBuilder<KatPlan> builder)
    {
        builder.ToTable("KatPlanlari");
        builder.HasIndex(x => x.BlokId);
        builder.Property(x => x.ResimUrl).HasMaxLength(500);
        builder.HasOne(x => x.Blok).WithMany(b => b.KatPlanlari).HasForeignKey(x => x.BlokId).OnDelete(DeleteBehavior.Cascade);
    }
}
