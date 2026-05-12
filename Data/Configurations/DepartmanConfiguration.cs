using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Guvenlik;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class DepartmanConfiguration : IEntityTypeConfiguration<Departman>
{
    public void Configure(EntityTypeBuilder<Departman> builder)
    {
        builder.ToTable("Departmanlar");
        builder.HasIndex(x => x.SiteId);
        builder.HasIndex(x => x.YoneticiId);
        builder.Property(x => x.DepartmanAdi).HasMaxLength(100).IsRequired();
        builder.HasOne(x => x.Site).WithMany().HasForeignKey(x => x.SiteId).OnDelete(DeleteBehavior.Cascade);
        builder.HasOne(x => x.Yonetici).WithMany().HasForeignKey(x => x.YoneticiId).OnDelete(DeleteBehavior.SetNull);
    }
}
