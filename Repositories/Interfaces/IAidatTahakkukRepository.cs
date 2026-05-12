using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IAidatTahakkukRepository : IGenericRepository<AidatTahakkuk>
{
    Task<IEnumerable<AidatTahakkuk>> GetByBirimIdAsync(int birimId);
    Task<IEnumerable<AidatTahakkuk>> GetBySiteIdAsync(int siteId);
    Task<IEnumerable<AidatTahakkuk>> GetOdenmemisTahakkuklarAsync(int birimId);
}
