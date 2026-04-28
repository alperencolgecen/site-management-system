using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IOdemeRepository : IGenericRepository<Odeme>
{
    Task<IEnumerable<Odeme>> GetByBirimIdAsync(int birimId);
    Task<IEnumerable<Odeme>> GetBySakinIdAsync(int sakinId);
    Task<IEnumerable<Odeme>> GetByTahakkukIdAsync(int tahakkukId);
    Task<IEnumerable<Odeme>> GetByDateRangeAsync(DateTime startDate, DateTime endDate);
}
