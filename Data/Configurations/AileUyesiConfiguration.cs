using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class AileUyesiConfiguration : IEntityTypeConfiguration<AileUyesi>
{
    public void Configure(EntityTypeBuilder<AileUyesi> builder)
    {
        builder.ToTable("AileUyeleri");
        builder.HasIndex(x => x.SakinId);
        builder.Property(x => x.Ad).HasMaxLength(100).IsRequired();
        builder.Property(x => x.Soyad).HasMaxLength(100).IsRequired();
        builder.Property(x => x.Yakinlik).HasMaxLength(50).IsRequired();
        builder.Property(x => x.TCKimlikNo).HasMaxLength(11);
        builder.Property(x => x.Telefon).HasMaxLength(20);
        builder.HasOne(x => x.Sakin).WithMany(s => s.AileUyeleri).HasForeignKey(x => x.SakinId).OnDelete(DeleteBehavior.Cascade);
    }
}
