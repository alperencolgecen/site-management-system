using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IOtoparkAlaniRepository : IGenericRepository<OtoparkAlani>
{
    Task<IEnumerable<OtoparkAlani>> GetBySiteIdAsync(int siteId);
    Task<IEnumerable<OtoparkAlani>> GetByBlokIdAsync(int blokId);
    Task<IEnumerable<OtoparkAlani>> GetBosParkAlanlariAsync(int siteId);
}
