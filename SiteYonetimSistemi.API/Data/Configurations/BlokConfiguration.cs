using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class BlokConfiguration : IEntityTypeConfiguration<Blok>
{
    public void Configure(EntityTypeBuilder<Blok> builder)
    {
        builder.ToTable("Bloklar");
        builder.HasIndex(x => new { x.SiteId, x.BlokKodu }).IsUnique();
        builder.HasIndex(x => x.SiteId);
        builder.HasIndex(x => x.EtapId);
        builder.Property(x => x.BlokKodu).HasMaxLength(50).IsRequired();
        builder.Property(x => x.BlokAdi).HasMaxLength(100).IsRequired();
        builder.Property(x => x.KatSayisi).IsRequired();
        builder.Property(x => x.ZeminAltKat).HasDefaultValue((short)0);
        builder.Property(x => x.AsansorSayisi).IsRequired();
        builder.Property(x => x.InsaatYili).IsRequired(false);
        builder.Property(x => x.OtoparkiVar).HasDefaultValue(false);
        builder.Property(x => x.Notlar).HasMaxLength(1000);
        builder.HasOne(x => x.Site).WithMany(s => s.Bloklar).HasForeignKey(x => x.SiteId).OnDelete(DeleteBehavior.Cascade);
        builder.HasOne(x => x.Etap).WithMany(e => e.Bloklar).HasForeignKey(x => x.EtapId).OnDelete(DeleteBehavior.SetNull);
    }
}
