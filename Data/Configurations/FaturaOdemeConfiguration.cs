using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class FaturaOdemeConfiguration : IEntityTypeConfiguration<FaturaOdeme>
{
    public void Configure(EntityTypeBuilder<FaturaOdeme> builder)
    {
        builder.ToTable("FaturaOdemeleri");
        builder.HasIndex(x => x.FaturaId);
        builder.HasIndex(x => x.BankaHesapId);
        builder.HasIndex(x => x.KasaSandikId);
        builder.Property(x => x.OdemeTutari).HasColumnType("decimal(18,2)").IsRequired();
        builder.Property(x => x.ReferansNumarasi).HasMaxLength(100);
        builder.HasOne(x => x.Fatura).WithMany().HasForeignKey(x => x.FaturaId).OnDelete(DeleteBehavior.Cascade);
        builder.HasOne(x => x.BankaHesap).WithMany().HasForeignKey(x => x.BankaHesapId).OnDelete(DeleteBehavior.SetNull);
        builder.HasOne(x => x.KasaSandik).WithMany().HasForeignKey(x => x.KasaSandikId).OnDelete(DeleteBehavior.SetNull);
    }
}
