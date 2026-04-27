using SiteYonetimSistemi.API.Models.Auth;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IRefreshTokenRepository : IGenericRepository<RefreshToken>
{
    Task<IEnumerable<RefreshToken>> GetByKullaniciIdAsync(int kullaniciId);
    Task<RefreshToken?> GetByTokenAsync(string token);
}
