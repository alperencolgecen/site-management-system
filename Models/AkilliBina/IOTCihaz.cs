using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.AkilliBina;

public enum CihazTipi
{
    Sicaklik,
    Nem,
    Duman,
    Sizinti,
    Hareket,
    Aydinlatma
}

public class IOTCihaz : BaseEntity
{
    public int OrtakAlanId { get; set; }
    public CihazTipi CihazTipi { get; set; }
    public string? CihazMarkasi { get; set; }
    public string MacAdres { get; set; } = string.Empty;
    public string? IpAdresi { get; set; }
    public string? FirmwareVersiyonu { get; set; }
    public DateTime? SonHeartbeat { get; set; }
    public bool AktifMi { get; set; } = true;

    // Navigation
    public OrtakAlan? OrtakAlan { get; set; }
    public ICollection<IOTUyari> Uyarilar { get; set; } = new List<IOTUyari>();
}
