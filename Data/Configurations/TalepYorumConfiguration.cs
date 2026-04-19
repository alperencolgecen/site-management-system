using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.TeknikBakim;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class TalepYorumConfiguration : IEntityTypeConfiguration<TalepYorum>
{
    public void Configure(EntityTypeBuilder<TalepYorum> builder)
    {
        builder.ToTable("TalepYorumlari");
        builder.HasIndex(x => x.TalepId);
        builder.HasIndex(x => x.KullaniciId);
        builder.Property(x => x.Yorum).HasMaxLength(2000).IsRequired();
        builder.Property(x => x.EkDosyaUrl).HasMaxLength(500);
        builder.Property(x => x.DahiliMi).HasDefaultValue(false);
    }
}
