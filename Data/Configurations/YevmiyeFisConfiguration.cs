using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class YevmiyeFisConfiguration : IEntityTypeConfiguration<YevmiyeFis>
{
    public void Configure(EntityTypeBuilder<YevmiyeFis> builder)
    {
        builder.ToTable("YevmiyeFisleri");
        builder.HasIndex(x => x.SiteId);
        builder.HasIndex(x => x.FisNo).IsUnique();
        builder.HasIndex(x => x.FisTarihi);
        builder.Property(x => x.FisNo).HasMaxLength(50).IsRequired();
        builder.Property(x => x.Aciklama).HasMaxLength(500);
        builder.Property(x => x.ReferansTipi).HasMaxLength(50);
        builder.Property(x => x.ToplamBorc).HasColumnType("decimal(18,2)").IsRequired();
        builder.Property(x => x.ToplamAlacak).HasColumnType("decimal(18,2)").IsRequired();
        builder.HasOne(x => x.Site).WithMany().HasForeignKey(x => x.SiteId).OnDelete(DeleteBehavior.Cascade);
    }
}
