using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using SiteYonetimSistemi.API.Common.Exceptions;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.DTOs.Auth;
using SiteYonetimSistemi.API.Helpers;
using SiteYonetimSistemi.API.Models.Auth;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.KullaniciYetki;
using SiteYonetimSistemi.API.Services.Interfaces;
using BCrypt.Net;

namespace SiteYonetimSistemi.API.Services.Concrete
{
    public class AuthService : IAuthService
    {
        private readonly AppDbContext _context;
        private readonly JwtHelper _jwtHelper;
        private readonly IConfiguration _configuration;

        public AuthService(AppDbContext context, JwtHelper jwtHelper, IConfiguration configuration)
        {
            _context = context;
            _jwtHelper = jwtHelper;
            _configuration = configuration;
        }

        public async Task<ApiResponse<LoginResponseDto>> LoginAsync(LoginDto dto, string? ipAdresi)
        {
            var kullanici = await _context.Kullanicilar
                .FirstOrDefaultAsync(k => k.Eposta == dto.Eposta && !k.SilindiMi);

            // Debug: Şifre hash kontrolü
            if (kullanici == null)
            {
                await LogAuthAttempt(dto.Eposta, false, ipAdresi, "Kullanıcı bulunamadı");
                throw new UnauthorizedException("Geçersiz e-posta veya şifre.");
            }

            // Şifre hash'i null veya boş mu kontrol et
            if (string.IsNullOrEmpty(kullanici.SifreHash))
            {
                await LogAuthAttempt(dto.Eposta, false, ipAdresi, "Şifre hash boş");
                throw new UnauthorizedException("Geçersiz e-posta veya şifre. [HashMissing]");
            }

            if (!BCrypt.Net.BCrypt.Verify(dto.Sifre, kullanici.SifreHash))
            {
                await LogAuthAttempt(dto.Eposta, false, ipAdresi, "Şifre eşleşmedi");
                throw new UnauthorizedException("Geçersiz e-posta veya şifre.");
            }

            if (!kullanici.AktifMi)
            {
                await LogAuthAttempt(dto.Eposta, false, ipAdresi, "Kullanıcı hesabı pasif");
                throw new UnauthorizedException("Hesabınız aktif değil.");
            }

            var roller = await _context.KullaniciRolleri
                .Include(kr => kr.Rol)
                .Where(kr => kr.KullaniciId == kullanici.Id)
                .Select(kr => kr.Rol.RolAdi)
                .ToListAsync();

            var accessToken = _jwtHelper.GenerateAccessToken(kullanici, roller);
            var refreshTokenString = _jwtHelper.GenerateRefreshToken();

            var refreshToken = new RefreshToken
            {
                KullaniciId = kullanici.Id,
                Token = refreshTokenString,
                OlusturulmaTarihi = DateTime.UtcNow,
                SonGecerlilikTarihi = DateTime.UtcNow.AddDays(double.Parse(_configuration["JwtSettings:RefreshTokenExpirationDays"] ?? "7")),
                IpAdresi = ipAdresi,
                KullanildiMi = false
            };

            _context.RefreshTokenlar.Add(refreshToken);
            
            kullanici.SonGirisTarihi = DateTime.Now;
            _context.Kullanicilar.Update(kullanici);
            
            await LogAuthAttempt(dto.Eposta, true, ipAdresi, "Başarılı giriş");
            await _context.SaveChangesAsync();

            return new ApiResponse<LoginResponseDto>
            {
                Data = new LoginResponseDto
                {
                    AccessToken = accessToken,
                    RefreshToken = refreshTokenString,
                    SonGecerlilikTarihi = refreshToken.SonGecerlilikTarihi,
                    Kullanici = new KullaniciResponseDto
                    {
                        Id = kullanici.Id,
                        Ad = kullanici.Ad,
                        Soyad = kullanici.Soyad,
                        Eposta = kullanici.Eposta
                    }
                },
                Success = true,
                Message = "Giriş başarılı."
            };
        }

        public async Task<ApiResponse<LoginResponseDto>> RefreshTokenAsync(RefreshTokenDto dto, string? ipAdresi)
        {
            var principal = _jwtHelper.GetPrincipalFromExpiredToken(dto.AccessToken);
            if (principal == null)
            {
                throw new UnauthorizedException("Geçersiz access token veya anahtar.");
            }

            var claimUserId = principal.Claims.FirstOrDefault(c => c.Type == ClaimTypes.NameIdentifier)?.Value;
            if (!int.TryParse(claimUserId, out int kullaniciId))
            {
                throw new UnauthorizedException("Geçersiz token payload.");
            }

            var activeRefreshToken = await _context.RefreshTokenlar
                .FirstOrDefaultAsync(r => r.Token == dto.RefreshToken && r.KullaniciId == kullaniciId);

            if (activeRefreshToken == null)
                throw new UnauthorizedException("Geçersiz refresh token.");

            if (activeRefreshToken.KullanildiMi)
            {
                // Refresh token reuse detected!
                throw new UnauthorizedException("Bu refresh token zaten kullanılmış. Yeniden giriş yapın.");
            }

            if (activeRefreshToken.SonGecerlilikTarihi <= DateTime.UtcNow)
                throw new UnauthorizedException("Refresh token süresi dolmuş.");

            // Mark as used
            activeRefreshToken.KullanildiMi = true;
            _context.RefreshTokenlar.Update(activeRefreshToken);

            var kullanici = await _context.Kullanicilar.FindAsync(kullaniciId);
            if (kullanici == null || !kullanici.AktifMi)
                throw new UnauthorizedException("Kullanıcı bulunamadı veya pasif.");

            var roller = await _context.KullaniciRolleri
                .Include(kr => kr.Rol)
                .Where(kr => kr.KullaniciId == kullanici.Id)
                .Select(kr => kr.Rol.RolAdi)
                .ToListAsync();

            var newAccessToken = _jwtHelper.GenerateAccessToken(kullanici, roller);
            var newRefreshTokenString = _jwtHelper.GenerateRefreshToken();

            var newRefreshToken = new RefreshToken
            {
                KullaniciId = kullanici.Id,
                Token = newRefreshTokenString,
                OlusturulmaTarihi = DateTime.UtcNow,
                SonGecerlilikTarihi = DateTime.UtcNow.AddDays(double.Parse(_configuration["JwtSettings:RefreshTokenExpirationDays"] ?? "7")),
                IpAdresi = ipAdresi,
                KullanildiMi = false
            };

            _context.RefreshTokenlar.Add(newRefreshToken);
            await _context.SaveChangesAsync();

            return new ApiResponse<LoginResponseDto>
            {
                Data = new LoginResponseDto
                {
                    AccessToken = newAccessToken,
                    RefreshToken = newRefreshTokenString,
                    SonGecerlilikTarihi = newRefreshToken.SonGecerlilikTarihi,
                    Kullanici = new KullaniciResponseDto
                    {
                        Id = kullanici.Id,
                        Ad = kullanici.Ad,
                        Soyad = kullanici.Soyad,
                        Eposta = kullanici.Eposta
                    }
                },
                Success = true,
                Message = "Token yenilendi."
            };
        }

        public async Task<ApiResponse<bool>> LogoutAsync(string refreshToken)
        {
            var tokenEntity = await _context.RefreshTokenlar
                .FirstOrDefaultAsync(r => r.Token == refreshToken);

            if (tokenEntity != null)
            {
                tokenEntity.KullanildiMi = true; // Mark as invalidated
                _context.RefreshTokenlar.Update(tokenEntity);
                await _context.SaveChangesAsync();
            }

            return new ApiResponse<bool> { Data = true, Success = true, Message = "Çıkış başarılı." };
        }

        public async Task<ApiResponse<KullaniciResponseDto>> RegisterAsync(RegisterDto dto)
        {
            var existingUser = await _context.Kullanicilar.FirstOrDefaultAsync(k => k.Eposta == dto.Eposta);
            if (existingUser != null)
            {
                throw new ValidationException(new List<string> { "Bu e-posta adresi zaten kullanılıyor." });
            }

            var yeniKullanici = new Kullanici
            {
                Ad = dto.Ad,
                Soyad = dto.Soyad,
                Eposta = dto.Eposta,
                Telefon = dto.Telefon,
                SifreHash = BCrypt.Net.BCrypt.HashPassword(dto.Sifre),
                AktifMi = true, // Normalde e-posta onayı vb. gerekebilir
                OlusturulmaTarihi = DateTime.Now
            };

            _context.Kullanicilar.Add(yeniKullanici);
            await _context.SaveChangesAsync();
            
            // Varsayılan rol ataması yapılabilir...

            return new ApiResponse<KullaniciResponseDto>
            {
                Data = new KullaniciResponseDto
                {
                    Id = yeniKullanici.Id,
                    Ad = yeniKullanici.Ad,
                    Soyad = yeniKullanici.Soyad,
                    Eposta = yeniKullanici.Eposta
                },
                Success = true,
                Message = "Kullanıcı başarıyla kaydedildi."
            };
        }

        public async Task<ApiResponse<bool>> SifreDegistirAsync(int kullaniciId, SifreDegistirDto dto)
        {
            if (dto.YeniSifre != dto.YeniSifreTekrar)
            {
                throw new ValidationException("Yeni şifreler eşleşmiyor.");
            }

            var kullanici = await _context.Kullanicilar.FindAsync(kullaniciId);
            if (kullanici == null)
            {
                throw new NotFoundException("Kullanıcı bulunamadı.");
            }

            if (!BCrypt.Net.BCrypt.Verify(dto.MevcutSifre, kullanici.SifreHash))
            {
                throw new ValidationException("Mevcut şifre yanlış.");
            }

            kullanici.SifreHash = BCrypt.Net.BCrypt.HashPassword(dto.YeniSifre);
            kullanici.GuncellemeTarihi = DateTime.Now;
            _context.Kullanicilar.Update(kullanici);
            
            // Tüm aktif refresh tokenları geçersiz kıl (güvenlik için)
            var activeTokens = await _context.RefreshTokenlar
                .Where(r => r.KullaniciId == kullaniciId && !r.KullanildiMi)
                .ToListAsync();
            
            foreach(var t in activeTokens)
               t.KullanildiMi = true;
               
            await _context.SaveChangesAsync();

            return new ApiResponse<bool> { Data = true, Success = true, Message = "Şifre başarıyla değiştirildi." };
        }

        public async Task<ApiResponse<bool>> SifreSifirlamaIstegiAsync(SifreSifirlamaDto dto)
        {
            var kullanici = await _context.Kullanicilar.FirstOrDefaultAsync(k => k.Eposta == dto.Eposta);
            if (kullanici != null)
            {
                // TODO: Şifre sıfırlama token'ı oluştur ve e-posta gönder (bu aşamada simüle ediliyor)
            }
            
            // Güvenlik: Her halükarda başarılı mesajı dön ki e-posta varlığı test edilmesin
            return new ApiResponse<bool> { Data = true, Success = true, Message = "Eğer e-posta sistemimizde kayıtlıysa, şifre sıfırlama talimatları gönderilecektir." };
        }

        private async Task LogAuthAttempt(string eposta, bool basariliMi, string? ipAdresi, string mesaj)
        {
            var log = new KimlikDogrulamaLog
            {
                OlayTipi = basariliMi ? "Basarili_Giris" : "Basarisiz_Giris",
                BasariliMi = basariliMi,
                IpAdresi = ipAdresi ?? "Bilinmiyor",
                BasarisizlikSebebi = basariliMi ? null : mesaj,
                OlusturulmaTarihi = DateTime.Now,
                KullaniciId = null // Başarısız girişte ID bilinmeyebilir
            };

            var user = await _context.Kullanicilar.FirstOrDefaultAsync(u => u.Eposta == eposta);
            if (user != null)
            {
                log.KullaniciId = user.Id;
            }

            _context.KimlikDogrulamaLoglari.Add(log);
        }
    }
}
