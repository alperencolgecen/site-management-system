using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class OdemeYontemiConfiguration : IEntityTypeConfiguration<OdemeYontemi>
{
    public void Configure(EntityTypeBuilder<OdemeYontemi> builder)
    {
        builder.ToTable("OdemeYontemleri");
        builder.HasIndex(x => x.Kod).IsUnique();
        builder.Property(x => x.Kod).HasMaxLength(50).IsRequired();
        builder.Property(x => x.Etiket).HasMaxLength(100).IsRequired();
        builder.Property(x => x.IslemUcretOrani).HasColumnType("decimal(5,4)").HasDefaultValue(0);
    }
}
