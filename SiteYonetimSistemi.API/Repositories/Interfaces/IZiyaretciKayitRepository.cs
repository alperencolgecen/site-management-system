using SiteYonetimSistemi.API.Models.Guvenlik;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IZiyaretciKayitRepository : IGenericRepository<ZiyaretciKayit>
{
    Task<IEnumerable<ZiyaretciKayit>> GetBySiteIdAsync(int siteId);
    Task<IEnumerable<ZiyaretciKayit>> GetActiveVisitorsAsync(int siteId);
}
