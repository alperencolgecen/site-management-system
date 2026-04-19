using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class YevmiyeFis : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public string FisNo { get; set; } = string.Empty;
    public DateTime FisTarihi { get; set; }
    public string? Aciklama { get; set; }
    public string? ReferansTipi { get; set; }
    public int? ReferansId { get; set; }
    public decimal ToplamBorc { get; set; }
    public decimal ToplamAlacak { get; set; }
    public int KaydedenKullaniciId { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public Kullanici? KaydedenKullanici { get; set; }
    public ICollection<YevmiyeSatir> Satirlar { get; set; } = new List<YevmiyeSatir>();
}
