using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IBlokRepository : IGenericRepository<Blok>
{
    Task<IEnumerable<Blok>> GetBySiteIdAsync(int siteId);
    Task<IEnumerable<Blok>> GetByEtapIdAsync(int etapId);
}
