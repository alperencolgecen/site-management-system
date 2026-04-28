using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IAidatRepository : IGenericRepository<AidatTahakkuk>
{
    Task<IEnumerable<AidatTahakkuk>> GetGecikmisAidatlarAsync(int siteId);
    Task<decimal> GetToplamBorcAsync(int birimId);
    Task<IEnumerable<AidatTahakkuk>> GetBirimAidatlariAsync(int birimId, int yil);
}
