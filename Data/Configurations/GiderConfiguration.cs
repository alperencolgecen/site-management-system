using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class GiderConfiguration : IEntityTypeConfiguration<Gider>
{
    public void Configure(EntityTypeBuilder<Gider> builder)
    {
        builder.ToTable("Giderler");
        builder.HasIndex(x => x.SiteId);
        builder.HasIndex(x => x.GiderKategoriId);
        builder.HasIndex(x => x.TedarikciId);
        builder.HasIndex(x => x.FaturaId);
        builder.Property(x => x.Aciklama).HasMaxLength(500).IsRequired();
        builder.Property(x => x.Tutar).HasColumnType("decimal(18,2)").IsRequired();
        builder.Property(x => x.ParaBirimi).HasMaxLength(10).HasDefaultValue("TRY");
        builder.Property(x => x.DosyaUrl).HasMaxLength(500);
        builder.Property(x => x.Notlar).HasMaxLength(2000);
        builder.HasOne(x => x.Site).WithMany().HasForeignKey(x => x.SiteId).OnDelete(DeleteBehavior.Cascade);
        builder.HasOne(x => x.GiderKategori).WithMany().HasForeignKey(x => x.GiderKategoriId).OnDelete(DeleteBehavior.Restrict);
        builder.HasOne(x => x.Tedarikci).WithMany().HasForeignKey(x => x.TedarikciId).OnDelete(DeleteBehavior.SetNull);
        builder.HasOne(x => x.Fatura).WithMany().HasForeignKey(x => x.FaturaId).OnDelete(DeleteBehavior.SetNull);
    }
}
