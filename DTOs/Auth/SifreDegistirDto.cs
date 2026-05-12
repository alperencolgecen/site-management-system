namespace SiteYonetimSistemi.API.DTOs.Auth
{
    public class SifreDegistirDto
    {
        public string MevcutSifre { get; set; } = string.Empty;
        public string YeniSifre { get; set; } = string.Empty;
        public string YeniSifreTekrar { get; set; } = string.Empty;
    }
}
