using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IBankaIslemRepository : IGenericRepository<BankaIslem>
{
    Task<IEnumerable<BankaIslem>> GetByBankaHesapIdAsync(int bankaHesapId);
}
