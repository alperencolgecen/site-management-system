using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.KullaniciYetki;

public class KisiselVeriTalep : BaseEntityNoSoftDelete
{
    public int KullaniciId { get; set; }
    public string TalepTipi { get; set; } = string.Empty;
    public string Durum { get; set; } = string.Empty;
    public DateTime TalepTarihi { get; set; } = DateTime.Now;
    public DateTime? TamamlanmaTarihi { get; set; }
    public int? IsleyenKullaniciId { get; set; }

    // Navigation
    public Kullanici? Kullanici { get; set; }
    public Kullanici? IsleyenKullanici { get; set; }
}
