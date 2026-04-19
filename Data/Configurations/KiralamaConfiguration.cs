using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class KiralamaConfiguration : IEntityTypeConfiguration<Kiralama>
{
    public void Configure(EntityTypeBuilder<Kiralama> builder)
    {
        builder.ToTable("Kiralamalar");
        builder.HasIndex(x => x.BirimId);
        builder.HasIndex(x => x.KiraciId);
        builder.HasIndex(x => x.SahipId);
        builder.Property(x => x.SozlesmeBaslangicTarihi).IsRequired();
        builder.Property(x => x.Aidat).HasColumnType("decimal(18,2)").IsRequired();
        builder.Property(x => x.Depozito).HasColumnType("decimal(18,2)");
        builder.Property(x => x.SozlesmeDosyaUrl).HasMaxLength(500);
        builder.Property(x => x.Notlar).HasMaxLength(2000);
        builder.Property(x => x.AktifMi).HasDefaultValue(true);
        builder.HasOne(x => x.Birim).WithMany().HasForeignKey(x => x.BirimId).OnDelete(DeleteBehavior.Cascade);
        builder.HasOne(x => x.Kiraci).WithMany().HasForeignKey(x => x.KiraciId).OnDelete(DeleteBehavior.Restrict);
        builder.HasOne(x => x.Sahip).WithMany().HasForeignKey(x => x.SahipId).OnDelete(DeleteBehavior.Restrict);
    }
}
