using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Guvenlik;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class IzinTalepConfiguration : IEntityTypeConfiguration<IzinTalep>
{
    public void Configure(EntityTypeBuilder<IzinTalep> builder)
    {
        builder.ToTable("IzinTalepleri");
        builder.HasIndex(x => x.PersonelId);
        builder.HasIndex(x => x.BaslangicTarihi);
        builder.Property(x => x.IzinTipi).HasMaxLength(50).IsRequired();
        builder.Property(x => x.Durum).HasMaxLength(20).HasDefaultValue("beklemede");
        builder.Property(x => x.Notlar).HasMaxLength(1000);
    }
}
