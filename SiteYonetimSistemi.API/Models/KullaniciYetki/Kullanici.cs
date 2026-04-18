using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.KullaniciYetki;

public class Kullanici : BaseEntity
{
    public string Eposta { get; set; } = string.Empty;
    public string? Telefon { get; set; }
    public string SifreHash { get; set; } = string.Empty;
    public string Ad { get; set; } = string.Empty;
    public string Soyad { get; set; } = string.Empty;
    public string? TCKimlikNo { get; set; }
    public string? AvatarUrl { get; set; }
    public string TercihEdilenDil { get; set; } = "tr";
    public bool AktifMi { get; set; } = true;
    public DateTime? EpostaOnayTarihi { get; set; }
    public DateTime? SonGirisTarihi { get; set; }
    public bool CokFaktorluAktif { get; set; } = false;
    public bool IkiFaktorluAktif { get; set; } = false;

    // Navigation
    public ICollection<KullaniciRol> KullaniciRolleri { get; set; } = new List<KullaniciRol>();
    public ICollection<KullaniciRiza> KullaniciRizalari { get; set; } = new List<KullaniciRiza>();
}
