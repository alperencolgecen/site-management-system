using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.TeknikBakim;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class IsEmriParcaConfiguration : IEntityTypeConfiguration<IsEmriParca>
{
    public void Configure(EntityTypeBuilder<IsEmriParca> builder)
    {
        builder.ToTable("IsEmriParcalari");
        builder.HasIndex(x => x.IsEmriId);
        builder.Property(x => x.ParcaAdi).HasMaxLength(200).IsRequired();
        builder.Property(x => x.Miktar).HasColumnType("decimal(10,2)").IsRequired();
        builder.Property(x => x.BirimFiyat).HasColumnType("decimal(18,2)").IsRequired();
        builder.HasOne(x => x.IsEmri).WithMany(i => i.Parcalar).HasForeignKey(x => x.IsEmriId).OnDelete(DeleteBehavior.Cascade);
    }
}
