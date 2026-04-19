using SiteYonetimSistemi.API.Models.TeknikBakim;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IBakimKategoriRepository : IGenericRepository<BakimKategori>
{
    Task<IEnumerable<BakimKategori>> GetBySiteIdAsync(int siteId);
}
