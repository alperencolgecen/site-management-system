using SiteYonetimSistemi.API.Models.Anket;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IGenelToplantiRepository : IGenericRepository<GenelToplanti>
{
    Task<IEnumerable<GenelToplanti>> GetBySiteIdAsync(int siteId);
}
