using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.Enerji;

public class EnerjiFiyat : BaseEntityNoSoftDelete
{
    public string SayacTipi { get; set; } = string.Empty;
    public decimal BirimFiyat { get; set; }
    public DateTime GecerlilikTarihi { get; set; }
}
