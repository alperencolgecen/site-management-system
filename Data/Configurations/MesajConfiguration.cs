using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Iletisim;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class MesajConfiguration : IEntityTypeConfiguration<Mesaj>
{
    public void Configure(EntityTypeBuilder<Mesaj> builder)
    {
        builder.ToTable("Mesajlar");
        builder.HasIndex(x => x.GonderenId);
        builder.HasIndex(x => x.AliciId);
        builder.HasIndex(x => x.GonderimZamani);
        builder.Property(x => x.Konu).HasMaxLength(200);
        builder.Property(x => x.OkunduMu).HasDefaultValue(false);
        builder.HasOne(x => x.Gonderen).WithMany().HasForeignKey(x => x.GonderenId).OnDelete(DeleteBehavior.Restrict);
        builder.HasOne(x => x.Alici).WithMany().HasForeignKey(x => x.AliciId).OnDelete(DeleteBehavior.SetNull);
        builder.HasOne(x => x.UstMesaj).WithMany().HasForeignKey(x => x.UstMesajId).OnDelete(DeleteBehavior.SetNull);
    }
}
