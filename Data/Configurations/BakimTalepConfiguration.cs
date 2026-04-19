using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.TeknikBakim;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class BakimTalepConfiguration : IEntityTypeConfiguration<BakimTalep>
{
    public void Configure(EntityTypeBuilder<BakimTalep> builder)
    {
        builder.ToTable("BakimTalepler");
        builder.HasIndex(x => x.TalepNo).IsUnique();
        builder.HasIndex(x => x.SiteId);
        builder.HasIndex(x => x.BirimId);
        builder.HasIndex(x => x.Durum);
        builder.Property(x => x.TalepNo).HasMaxLength(50).IsRequired();
        builder.Property(x => x.Baslik).HasMaxLength(200).IsRequired();
        builder.Property(x => x.FotoUrl).HasMaxLength(500);
        builder.Property(x => x.Oncelik).HasMaxLength(20).HasDefaultValue("orta");
        builder.Property(x => x.Durum).HasMaxLength(20).HasDefaultValue("acik");
        builder.Property(x => x.CozumNotlari).HasMaxLength(2000);
        builder.Property(x => x.Maliyet).HasColumnType("decimal(18,2)");
    }
}
