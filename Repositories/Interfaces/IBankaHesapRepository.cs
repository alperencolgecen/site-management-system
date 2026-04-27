using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IBankaHesapRepository : IGenericRepository<BankaHesap>
{
    Task<IEnumerable<BankaHesap>> GetBySiteIdAsync(int siteId);
    Task<BankaHesap?> GetByIBANAsync(string iban);
}
