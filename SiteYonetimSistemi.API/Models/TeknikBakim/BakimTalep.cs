using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;
using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Models.TeknikBakim;

public class BakimTalep : BaseEntity
{
    public int SiteId { get; set; }
    public int? BirimId { get; set; }
    public int? OrtakAlanId { get; set; }
    public int KategoriId { get; set; }
    public int? BildirenSakinId { get; set; }
    public int? BildirenPersonelId { get; set; }
    public string TalepNo { get; set; } = string.Empty;
    public string Baslik { get; set; } = string.Empty;
    public string? Aciklama { get; set; }
    public string? FotoUrl { get; set; }
    public string Oncelik { get; set; } = "orta";
    public string Durum { get; set; } = "acik";
    public int? AtananPersonelId { get; set; }
    public int? TedarikciId { get; set; }
    public DateTime AcilmaZamani { get; set; } = DateTime.Now;
    public DateTime? CozumZamani { get; set; }
    public DateTime? KapanmaZamani { get; set; }
    public string? CozumNotlari { get; set; }
    public decimal? Maliyet { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public Birim? Birim { get; set; }
    public OrtakAlan? OrtakAlan { get; set; }
    public BakimKategori? Kategori { get; set; }
    public Sakin? BildirenSakin { get; set; }
    public Tedarikci? Tedarikci { get; set; }
}
