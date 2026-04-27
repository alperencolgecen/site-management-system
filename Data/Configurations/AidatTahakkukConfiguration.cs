using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class AidatTahakkukConfiguration : IEntityTypeConfiguration<AidatTahakkuk>
{
    public void Configure(EntityTypeBuilder<AidatTahakkuk> builder)
    {
        builder.ToTable("AidatTahakkuklari", t => t.HasCheckConstraint("CK_AidatTahakkuk_DonemAy", "DonemAy >= 1 AND DonemAy <= 12"));
        builder.Property(x => x.Tutar).HasColumnType("decimal(12,2)").IsRequired();
        builder.Property(x => x.OdenenTutar).HasColumnType("decimal(12,2)").IsRequired();
    }
}
