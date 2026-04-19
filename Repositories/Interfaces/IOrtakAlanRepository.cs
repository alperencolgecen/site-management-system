using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IOrtakAlanRepository : IGenericRepository<OrtakAlan>
{
    Task<IEnumerable<OrtakAlan>> GetBySiteIdAsync(int siteId);
    Task<IEnumerable<OrtakAlan>> GetByBlokIdAsync(int blokId);
}
