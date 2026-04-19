using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Auth;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces
{
    public interface IAuthService
    {
        Task<ApiResponse<LoginResponseDto>> LoginAsync(LoginDto dto, string? ipAdresi);
        Task<ApiResponse<LoginResponseDto>> RefreshTokenAsync(RefreshTokenDto dto, string? ipAdresi);
        Task<ApiResponse<bool>> LogoutAsync(string refreshToken);
        Task<ApiResponse<KullaniciResponseDto>> RegisterAsync(RegisterDto dto);
        Task<ApiResponse<bool>> SifreDegistirAsync(int kullaniciId, SifreDegistirDto dto);
        Task<ApiResponse<bool>> SifreSifirlamaIstegiAsync(SifreSifirlamaDto dto);
    }
}
