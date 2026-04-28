using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IKasaIslemRepository : IGenericRepository<KasaIslem>
{
    Task<IEnumerable<KasaIslem>> GetByKasaSandikIdAsync(int kasaSandikId);
}
