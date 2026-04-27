using SiteYonetimSistemi.API.Models.TeknikBakim;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IDemirbasRepository : IGenericRepository<Demirbas>
{
    Task<IEnumerable<Demirbas>> GetBySiteIdAsync(int siteId);
    Task<IEnumerable<Demirbas>> GetByOrtakAlanIdAsync(int ortakAlanId);
}
