using SiteYonetimSistemi.API.Models.TeknikBakim;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface ISarfMalzemeRepository : IGenericRepository<SarfMalzeme>
{
    Task<IEnumerable<SarfMalzeme>> GetBySiteIdAsync(int siteId);
}
