using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class BankaHesapConfiguration : IEntityTypeConfiguration<BankaHesap>
{
    public void Configure(EntityTypeBuilder<BankaHesap> builder)
    {
        builder.ToTable("BankaHesaplari");
        builder.HasIndex(x => x.SiteId);
        builder.HasIndex(x => x.IBAN).IsUnique();
        builder.Property(x => x.HesapAdi).HasMaxLength(100).IsRequired();
        builder.Property(x => x.BankaAdi).HasMaxLength(100).IsRequired();
        builder.Property(x => x.IBAN).HasMaxLength(34).IsRequired();
        builder.Property(x => x.HesapTipi).HasMaxLength(20).HasDefaultValue("vadesiz");
        builder.Property(x => x.ParaBirimiKodu).HasMaxLength(10).HasDefaultValue("TRY");
        builder.Property(x => x.MevcutBakiye).HasColumnType("decimal(18,2)").HasDefaultValue(0);
        builder.Property(x => x.AktifMi).HasDefaultValue(true);
        builder.HasOne(x => x.Site).WithMany().HasForeignKey(x => x.SiteId).OnDelete(DeleteBehavior.Cascade);
    }
}
