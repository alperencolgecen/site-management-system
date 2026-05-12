using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class KasaSandikConfiguration : IEntityTypeConfiguration<KasaSandik>
{
    public void Configure(EntityTypeBuilder<KasaSandik> builder)
    {
        builder.ToTable("KasaSandiklari");
        builder.HasIndex(x => x.SiteId);
        builder.HasIndex(x => x.SorumluKullaniciId);
        builder.Property(x => x.KasaAdi).HasMaxLength(100).IsRequired();
        builder.Property(x => x.ParaBirimiKodu).HasMaxLength(10).HasDefaultValue("TRY");
        builder.Property(x => x.MevcutBakiye).HasColumnType("decimal(18,2)").HasDefaultValue(0);
        builder.Property(x => x.AktifMi).HasDefaultValue(true);
        builder.HasOne(x => x.Site).WithMany().HasForeignKey(x => x.SiteId).OnDelete(DeleteBehavior.Cascade);
        builder.HasOne(x => x.SorumluKullanici).WithMany().HasForeignKey(x => x.SorumluKullaniciId).OnDelete(DeleteBehavior.Restrict);
    }
}
