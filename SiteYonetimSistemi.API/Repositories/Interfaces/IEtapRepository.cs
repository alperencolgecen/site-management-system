using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IEtapRepository : IGenericRepository<Etap>
{
    Task<IEnumerable<Etap>> GetBySiteIdAsync(int siteId);
}
