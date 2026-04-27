using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.Sistem;

public class SistemSaglikLog : BaseEntityNoSoftDelete
{
    public string ServisAdi { get; set; } = string.Empty;
    public decimal? SurekliCalismaOrani { get; set; }
    public string? SonBasarisizlikSebebi { get; set; }
    public DateTime KontrolZamani { get; set; } = DateTime.Now;
    public string DurumKodu { get; set; } = "OK";
}
