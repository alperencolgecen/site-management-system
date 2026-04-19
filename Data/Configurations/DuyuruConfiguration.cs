using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Iletisim;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class DuyuruConfiguration : IEntityTypeConfiguration<Duyuru>
{
    public void Configure(EntityTypeBuilder<Duyuru> builder)
    {
        builder.ToTable("Duyurular");
        builder.HasIndex(x => x.SiteId);
        builder.HasIndex(x => x.YayinlayanKullaniciId);
        builder.HasIndex(x => x.YayinTarihi);
        builder.Property(x => x.Baslik).HasMaxLength(200).IsRequired();
        builder.Property(x => x.Kategori).HasMaxLength(50);
        builder.Property(x => x.DuyuruTipi).HasMaxLength(30);
        builder.Property(x => x.Oncelik).HasMaxLength(20).HasDefaultValue("normal");
        builder.Property(x => x.HedefKitle).HasMaxLength(30).HasDefaultValue("tumu");
        builder.Property(x => x.EkDosyaUrl).HasMaxLength(500);
        builder.Property(x => x.SabitlendiMi).HasDefaultValue(false);
        builder.HasOne(x => x.Site).WithMany().HasForeignKey(x => x.SiteId).OnDelete(DeleteBehavior.Cascade);
    }
}
