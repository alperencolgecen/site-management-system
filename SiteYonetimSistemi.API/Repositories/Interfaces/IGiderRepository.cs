using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IGiderRepository : IGenericRepository<Gider>
{
    Task<IEnumerable<Gider>> GetBySiteIdAsync(int siteId);
    Task<IEnumerable<Gider>> GetByGiderKategoriIdAsync(int giderKategoriId);
}
