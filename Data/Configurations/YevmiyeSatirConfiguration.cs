using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class YevmiyeSatirConfiguration : IEntityTypeConfiguration<YevmiyeSatir>
{
    public void Configure(EntityTypeBuilder<YevmiyeSatir> builder)
    {
        builder.ToTable("YevmiyeSatirlari");
        builder.HasIndex(x => x.YevmiyeFisId);
        builder.HasIndex(x => x.HesapId);
        builder.Property(x => x.Borc).HasColumnType("decimal(18,2)").HasDefaultValue(0);
        builder.Property(x => x.Alacak).HasColumnType("decimal(18,2)").HasDefaultValue(0);
        builder.Property(x => x.Aciklama).HasMaxLength(500);
        builder.HasOne(x => x.YevmiyeFis).WithMany(f => f.Satirlar).HasForeignKey(x => x.YevmiyeFisId).OnDelete(DeleteBehavior.Cascade);
        builder.HasOne(x => x.Hesap).WithMany().HasForeignKey(x => x.HesapId).OnDelete(DeleteBehavior.Cascade);
    }
}
