using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Guvenlik;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class PersonelConfiguration : IEntityTypeConfiguration<Personel>
{
    public void Configure(EntityTypeBuilder<Personel> builder)
    {
        builder.ToTable("Personeller");
        builder.HasIndex(x => x.KullaniciId);
        builder.HasIndex(x => x.SiteId);
        builder.HasIndex(x => x.DepartmanId);
        builder.Property(x => x.PersonelNumarasi).HasMaxLength(50);
        builder.Property(x => x.Unvan).HasMaxLength(100);
        builder.Property(x => x.Departman).HasMaxLength(100);
        builder.Property(x => x.IstihdamTipi).HasMaxLength(30).HasDefaultValue("tam_zamanli");
        builder.Property(x => x.Maas).HasColumnType("decimal(18,2)");
        builder.Property(x => x.MaasParaBirimi).HasMaxLength(10);
        builder.Property(x => x.TCKimlikNo).HasMaxLength(11);
        builder.Property(x => x.IBAN).HasMaxLength(34);
        builder.Property(x => x.Notlar).HasMaxLength(2000);
        builder.HasOne(x => x.Kullanici).WithMany().HasForeignKey(x => x.KullaniciId).OnDelete(DeleteBehavior.Cascade);
        builder.HasOne(x => x.Site).WithMany().HasForeignKey(x => x.SiteId).OnDelete(DeleteBehavior.Cascade);
        builder.HasOne(x => x.DepartmanNavigation).WithMany(d => d.Personeller).HasForeignKey(x => x.DepartmanId).OnDelete(DeleteBehavior.SetNull);
    }
}
