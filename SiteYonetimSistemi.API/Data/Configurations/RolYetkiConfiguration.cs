using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class RolYetkiConfiguration : IEntityTypeConfiguration<RolYetki>
{
    public void Configure(EntityTypeBuilder<RolYetki> builder)
    {
        builder.ToTable("RolYetkileri");
        builder.HasKey(x => new { x.RolId, x.YetkiId });
        builder.HasIndex(x => x.RolId);
        builder.HasIndex(x => x.YetkiId);
        builder.HasOne(x => x.Rol).WithMany(r => r.RolYetkileri).HasForeignKey(x => x.RolId).OnDelete(DeleteBehavior.Cascade);
        builder.HasOne(x => x.Yetki).WithMany(y => y.RolYetkileri).HasForeignKey(x => x.YetkiId).OnDelete(DeleteBehavior.Cascade);
    }
}
