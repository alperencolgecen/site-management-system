using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IAidatKategoriRepository : IGenericRepository<AidatKategori>
{
    Task<IEnumerable<AidatKategori>> GetBySiteIdAsync(int siteId);
}
