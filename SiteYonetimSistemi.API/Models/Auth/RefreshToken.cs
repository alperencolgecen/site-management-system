using System;

namespace SiteYonetimSistemi.API.Models.Auth
{
    public class RefreshToken
    {
        public int Id { get; set; }
        public int KullaniciId { get; set; }
        public string Token { get; set; } = string.Empty;
        public DateTime OlusturulmaTarihi { get; set; }
        public DateTime SonGecerlilikTarihi { get; set; }
        public bool KullanildiMi { get; set; }
        public string? IpAdresi { get; set; }
    }
}
