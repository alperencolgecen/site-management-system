using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Guvenlik;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class VardiyaConfiguration : IEntityTypeConfiguration<Vardiya>
{
    public void Configure(EntityTypeBuilder<Vardiya> builder)
    {
        builder.ToTable("Vardiyalar");
        builder.HasIndex(x => x.DepartmanId);
        builder.Property(x => x.VardiyaTipi).HasMaxLength(50);
        builder.Property(x => x.VardiyaSaatleri).HasMaxLength(100);
        builder.HasOne(x => x.Departman).WithMany().HasForeignKey(x => x.DepartmanId).OnDelete(DeleteBehavior.Cascade);
    }
}
