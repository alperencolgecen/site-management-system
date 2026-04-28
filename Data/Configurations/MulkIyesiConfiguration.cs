using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class MulkIyesiConfiguration : IEntityTypeConfiguration<MulkIyesi>
{
    public void Configure(EntityTypeBuilder<MulkIyesi> builder)
    {
        builder.ToTable("MulkIyeleri");
        builder.HasIndex(x => x.BirimId);
        builder.HasIndex(x => x.SakinId);
        builder.Property(x => x.MulkiyetPayi).HasColumnType("decimal(5,4)").HasDefaultValue(1.0m);
        builder.Property(x => x.TapuNumarasi).HasMaxLength(100);
        builder.Property(x => x.KimdenAlindi).HasMaxLength(200);
        builder.Property(x => x.Notlar).HasMaxLength(1000);
        builder.Property(x => x.AnaSahibiMi).HasDefaultValue(false);
        builder.HasOne(x => x.Birim).WithMany().HasForeignKey(x => x.BirimId).OnDelete(DeleteBehavior.Cascade);
        builder.HasOne(x => x.Sakin).WithMany(s => s.MulkIyelikleri).HasForeignKey(x => x.SakinId).OnDelete(DeleteBehavior.Cascade);
    }
}
