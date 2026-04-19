using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IMaliYilRepository : IGenericRepository<MaliYil>
{
    Task<MaliYil?> GetBySiteAndYilAsync(int siteId, int yil);
    Task<IEnumerable<MaliYil>> GetBySiteIdAsync(int siteId);
}
