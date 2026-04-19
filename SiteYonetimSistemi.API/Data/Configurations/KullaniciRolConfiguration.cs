using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.KullaniciYetki;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class KullaniciRolConfiguration : IEntityTypeConfiguration<KullaniciRol>
{
    public void Configure(EntityTypeBuilder<KullaniciRol> builder)
    {
        builder.ToTable("KullaniciRolleri");
        builder.HasKey(x => new { x.KullaniciId, x.RolId });
        builder.HasIndex(x => x.KullaniciId);
        builder.HasIndex(x => x.RolId);
        builder.HasIndex(x => x.SiteId);
        builder.Property(x => x.SonGecerlilikTarihi).IsRequired(false);
        builder.HasOne(x => x.Kullanici).WithMany(k => k.KullaniciRolleri).HasForeignKey(x => x.KullaniciId).OnDelete(DeleteBehavior.Cascade);
        builder.HasOne(x => x.Rol).WithMany(r => r.KullaniciRolleri).HasForeignKey(x => x.RolId).OnDelete(DeleteBehavior.Cascade);
        builder.HasOne<Site>().WithMany().HasForeignKey(x => x.SiteId).OnDelete(DeleteBehavior.SetNull);
    }
}
