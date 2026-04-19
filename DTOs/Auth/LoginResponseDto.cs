using System;

namespace SiteYonetimSistemi.API.DTOs.Auth
{
    public class LoginResponseDto
    {
        public string AccessToken { get; set; } = string.Empty;
        public string RefreshToken { get; set; } = string.Empty;
        public DateTime SonGecerlilikTarihi { get; set; }
        public KullaniciResponseDto? Kullanici { get; set; }
    }

    public class KullaniciResponseDto
    {
        public int Id { get; set; }
        public string Ad { get; set; } = string.Empty;
        public string Soyad { get; set; } = string.Empty;
        public string Eposta { get; set; } = string.Empty;
    }
}
