using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Enerji;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class SayacOkumConfiguration : IEntityTypeConfiguration<SayacOkum>
{
    public void Configure(EntityTypeBuilder<SayacOkum> builder)
    {
        builder.ToTable("SayacOkumlari");
        builder.HasIndex(x => x.EnerjiSayacId);
        builder.HasIndex(x => x.OkumaTarihi);
        builder.Property(x => x.OkumaDegeri).HasColumnType("decimal(18,4)").IsRequired();
        builder.Property(x => x.Tuketim).HasColumnType("decimal(18,4)");
        builder.Property(x => x.FaturalananTutar).HasColumnType("decimal(18,2)");
        builder.HasOne(x => x.EnerjiSayac).WithMany(s => s.Okumalar).HasForeignKey(x => x.EnerjiSayacId).OnDelete(DeleteBehavior.Cascade);
    }
}
