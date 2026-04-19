using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IDepoRepository : IGenericRepository<Depo>
{
    Task<IEnumerable<Depo>> GetBySiteIdAsync(int siteId);
    Task<IEnumerable<Depo>> GetByBlokIdAsync(int blokId);
}
