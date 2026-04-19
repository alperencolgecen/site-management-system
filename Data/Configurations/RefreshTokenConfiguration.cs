using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Auth;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class RefreshTokenConfiguration : IEntityTypeConfiguration<RefreshToken>
{
    public void Configure(EntityTypeBuilder<RefreshToken> builder)
    {
        builder.ToTable("RefreshTokenlar");
        builder.HasIndex(x => x.Token).IsUnique();
        builder.HasIndex(x => x.KullaniciId);
        builder.Property(x => x.Token).HasMaxLength(500).IsRequired();
        builder.Property(x => x.OlusturulmaTarihi).IsRequired();
        builder.Property(x => x.SonGecerlilikTarihi).IsRequired();
        builder.Property(x => x.KullanildiMi).HasDefaultValue(false);
        builder.Property(x => x.IpAdresi).HasMaxLength(50);
    }
}
