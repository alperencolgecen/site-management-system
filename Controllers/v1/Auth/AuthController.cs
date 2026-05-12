using System.Security.Claims;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using SiteYonetimSistemi.API.DTOs.Auth;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Controllers.v1.Auth
{
    [Route("api/v1/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;

        public AuthController(IAuthService authService)
        {
            _authService = authService;
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginDto dto)
        {
            var ipAdresi = HttpContext.Connection.RemoteIpAddress?.ToString();
            var result = await _authService.LoginAsync(dto, ipAdresi);
            return Ok(result);
        }

        [HttpPost("refresh")]
        public async Task<IActionResult> RefreshToken([FromBody] RefreshTokenDto dto)
        {
            var ipAdresi = HttpContext.Connection.RemoteIpAddress?.ToString();
            var result = await _authService.RefreshTokenAsync(dto, ipAdresi);
            return Ok(result);
        }

        [HttpPost("logout")]
        public async Task<IActionResult> Logout([FromBody] RefreshTokenDto dto)
        {
            var result = await _authService.LogoutAsync(dto.RefreshToken);
            return Ok(result);
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterDto dto)
        {
            var result = await _authService.RegisterAsync(dto);
            return Ok(result);
        }

        [Authorize]
        [HttpPut("sifre-degistir")]
        public async Task<IActionResult> SifreDegistir([FromBody] SifreDegistirDto dto)
        {
            var kullaniciIdString = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (!int.TryParse(kullaniciIdString, out int kullaniciId))
                return Unauthorized(new { Success = false, Message = "Kullanıcı doğrulanamadı." });

            var result = await _authService.SifreDegistirAsync(kullaniciId, dto);
            return Ok(result);
        }

        [HttpPost("sifre-sifirlama-istegi")]
        public async Task<IActionResult> SifreSifirlamaIstegi([FromBody] SifreSifirlamaDto dto)
        {
            var result = await _authService.SifreSifirlamaIstegiAsync(dto);
            return Ok(result);
        }

        [Authorize]
        [HttpGet("profil")]
        public IActionResult Profil()
        {
            var profilBilgileri = new
            {
                Id = User.FindFirst(ClaimTypes.NameIdentifier)?.Value,
                Isim = User.FindFirst(ClaimTypes.Name)?.Value,
                Eposta = User.FindFirst(ClaimTypes.Email)?.Value,
                Roller = User.FindAll(ClaimTypes.Role)?.Select(r => r.Value)
            };
            
            return Ok(new { Success = true, Data = profilBilgileri });
        }
    }
}
