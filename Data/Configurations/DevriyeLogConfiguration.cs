using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Guvenlik;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class DevriyeLogConfiguration : IEntityTypeConfiguration<DevriyeLog>
{
    public void Configure(EntityTypeBuilder<DevriyeLog> builder)
    {
        builder.ToTable("DevriyeLoglari");
        builder.HasIndex(x => x.SiteId);
        builder.HasIndex(x => x.PersonelId);
        builder.HasIndex(x => x.BaslangicZamani);
        builder.Property(x => x.Durum).HasMaxLength(20).HasDefaultValue("devam_ediyor");
        builder.Property(x => x.Notlar).HasMaxLength(1000);
    }
}
