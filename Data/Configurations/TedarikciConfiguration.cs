using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class TedarikciConfiguration : IEntityTypeConfiguration<Tedarikci>
{
    public void Configure(EntityTypeBuilder<Tedarikci> builder)
    {
        builder.ToTable("Tedarikciler");
        builder.HasIndex(x => x.SiteId);
        builder.Property(x => x.SirketAdi).HasMaxLength(200).IsRequired();
        builder.Property(x => x.VergiNumarasi).HasMaxLength(20);
        builder.Property(x => x.YetkiliKisi).HasMaxLength(100);
        builder.Property(x => x.Telefon).HasMaxLength(20);
        builder.Property(x => x.Eposta).HasMaxLength(255);
        builder.Property(x => x.IBAN).HasMaxLength(34);
        builder.Property(x => x.Kategori).HasMaxLength(50);
        builder.Property(x => x.MevcutBakiye).HasColumnType("decimal(18,2)").HasDefaultValue(0);
        builder.Property(x => x.PerformansPuani).HasColumnType("decimal(3,2)");
        builder.Property(x => x.SigortaPoliceUrl).HasMaxLength(500);
        builder.Property(x => x.Notlar).HasMaxLength(2000);
        builder.HasOne(x => x.Site).WithMany().HasForeignKey(x => x.SiteId).OnDelete(DeleteBehavior.Cascade);
    }
}
