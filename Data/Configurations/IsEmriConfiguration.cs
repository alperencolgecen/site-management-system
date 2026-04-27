using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SiteYonetimSistemi.API.Models.TeknikBakim;

namespace SiteYonetimSistemi.API.Data.Configurations;

public class IsEmriConfiguration : IEntityTypeConfiguration<IsEmri>
{
    public void Configure(EntityTypeBuilder<IsEmri> builder)
    {
        builder.ToTable("IsEmirleri");
        builder.HasIndex(x => x.TalepId);
        builder.HasIndex(x => x.UstIsEmriId);
        builder.HasIndex(x => x.Durum);
        builder.Property(x => x.Baslik).HasMaxLength(200).IsRequired();
        builder.Property(x => x.TahminiMaliyet).HasColumnType("decimal(18,2)");
        builder.Property(x => x.GerceklesenMaliyet).HasColumnType("decimal(18,2)");
        builder.Property(x => x.Durum).HasMaxLength(20).HasDefaultValue("acik");
        builder.HasOne(x => x.UstIsEmri).WithMany(i => i.AltIsEmirleri).HasForeignKey(x => x.UstIsEmriId).OnDelete(DeleteBehavior.Restrict);
    }
}
