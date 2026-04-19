using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IGiderKategoriRepository : IGenericRepository<GiderKategori>
{
    Task<IEnumerable<GiderKategori>> GetBySiteIdAsync(int siteId);
}
