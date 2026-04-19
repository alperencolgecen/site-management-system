using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class MaliYilConfiguration : IEntityTypeConfiguration<MaliYil>
{
    public void Configure(EntityTypeBuilder<MaliYil> builder)
    {
        builder.ToTable("MaliYillar");
        builder.HasIndex(x => new { x.SiteId, x.Yil }).IsUnique();
        builder.HasIndex(x => x.SiteId);
        builder.Property(x => x.Yil).IsRequired();
        builder.Property(x => x.BaslangicTarihi).IsRequired();
        builder.Property(x => x.BitisTarihi).IsRequired();
        builder.Property(x => x.KapandiMi).HasDefaultValue(false);
        builder.HasOne(x => x.Site).WithMany().HasForeignKey(x => x.SiteId).OnDelete(DeleteBehavior.Cascade);
    }
}
