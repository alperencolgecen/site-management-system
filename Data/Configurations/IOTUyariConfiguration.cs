using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.AkilliBina;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class IOTUyariConfiguration : IEntityTypeConfiguration<IOTUyari>
{
    public void Configure(EntityTypeBuilder<IOTUyari> builder)
    {
        builder.ToTable("IOTUyari");
        builder.HasIndex(x => x.CihazId);
        builder.HasIndex(x => x.OlusturulmaTarihi);
        builder.Property(x => x.UyariTipi).HasMaxLength(50).IsRequired();
        builder.Property(x => x.UyariDegeri).HasMaxLength(100);
        builder.HasOne(x => x.Cihaz).WithMany(c => c.Uyarilar).HasForeignKey(x => x.CihazId).OnDelete(DeleteBehavior.Cascade);
    }
}
