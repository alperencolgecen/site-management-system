using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.KiraciYonetimi;

public class Sakin : BaseEntity
{
    public int? KullaniciId { get; set; }
    public string Ad { get; set; } = string.Empty;
    public string Soyad { get; set; } = string.Empty;
    public string? TCKimlikNo { get; set; }
    public DateTime? DogumTarihi { get; set; }
    public char? Cinsiyet { get; set; }
    public string? Telefon { get; set; }
    public string? Eposta { get; set; }
    public string? AcilTelefon { get; set; }
    public string Uyruk { get; set; } = "TR";
    public string? FotoUrl { get; set; }
    public string? Notlar { get; set; }

    // Navigation
    public Kullanici? Kullanici { get; set; }
    public ICollection<MulkIyesi> MulkIyelikleri { get; set; } = new List<MulkIyesi>();
    public ICollection<AileUyesi> AileUyeleri { get; set; } = new List<AileUyesi>();
    public ICollection<Arac> Araclar { get; set; } = new List<Arac>();
    public ICollection<ErisimKarti> ErisimKartlari { get; set; } = new List<ErisimKarti>();
    public ICollection<EvcilHayvan> EvcilHayvanlar { get; set; } = new List<EvcilHayvan>();
}
