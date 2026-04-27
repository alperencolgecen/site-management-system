using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IKasaSandikRepository : IGenericRepository<KasaSandik>
{
    Task<IEnumerable<KasaSandik>> GetBySiteIdAsync(int siteId);
}
