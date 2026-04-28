using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.AkilliBina;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class IOTCihazConfiguration : IEntityTypeConfiguration<IOTCihaz>
{
    public void Configure(EntityTypeBuilder<IOTCihaz> builder)
    {
        builder.ToTable("IOTCihazlar");
        builder.HasIndex(x => x.OrtakAlanId).HasDatabaseName("IX_IOTCihazlari_OrtakAlan");
        builder.HasIndex(x => x.AktifMi).HasDatabaseName("IX_IOTCihazlari_Aktif");
        builder.HasIndex(x => x.MacAdres).IsUnique().HasDatabaseName("IX_IOTCihazlari_MacAdres");
        builder.Property(x => x.CihazTipi).HasConversion<string>().HasMaxLength(50).IsRequired();
        builder.Property(x => x.CihazMarkasi).HasMaxLength(100);
        builder.Property(x => x.MacAdres).HasMaxLength(17).IsRequired();
        builder.Property(x => x.IpAdresi).HasMaxLength(15);
        builder.Property(x => x.FirmwareVersiyonu).HasMaxLength(50);
        builder.Property(x => x.AktifMi).HasDefaultValue(true);
    }
}
