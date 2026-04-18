using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Guvenlik;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class GirisKayitConfiguration : IEntityTypeConfiguration<GirisKayit>
{
    public void Configure(EntityTypeBuilder<GirisKayit> builder)
    {
        builder.HasIndex(x => x.OlayZamani);
    }
}
