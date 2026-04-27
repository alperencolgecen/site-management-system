namespace SiteYonetimSistemi.API.DTOs.Auth
{
    public class RegisterDto
    {
        public string Ad { get; set; } = string.Empty;
        public string Soyad { get; set; } = string.Empty;
        public string Eposta { get; set; } = string.Empty;
        public string Telefon { get; set; } = string.Empty;
        public string Sifre { get; set; } = string.Empty;
    }
}
