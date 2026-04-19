using SiteYonetimSistemi.API.Models.Guvenlik;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IDevriyeLogRepository : IGenericRepository<DevriyeLog>
{
    Task<IEnumerable<DevriyeLog>> GetBySiteIdAsync(int siteId);
    Task<IEnumerable<DevriyeLog>> GetByPersonelIdAsync(int personelId);
}
