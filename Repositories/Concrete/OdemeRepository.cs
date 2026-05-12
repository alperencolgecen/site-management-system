using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class OdemeRepository : GenericRepository<Odeme>, IOdemeRepository
{
    public OdemeRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<Odeme>> GetByBirimIdAsync(int birimId)
    {
        return await _dbSet
            .Where(o => o.BirimId == birimId)
            .ToListAsync();
    }

    public async Task<IEnumerable<Odeme>> GetBySakinIdAsync(int sakinId)
    {
        return await _dbSet
            .Where(o => o.SakinId == sakinId)
            .ToListAsync();
    }

    public async Task<IEnumerable<Odeme>> GetByTahakkukIdAsync(int tahakkukId)
    {
        return await _dbSet
            .Where(o => o.TahakkukId == tahakkukId)
            .ToListAsync();
    }

    public async Task<IEnumerable<Odeme>> GetByDateRangeAsync(DateTime startDate, DateTime endDate)
    {
        return await _dbSet
            .Where(o => o.OdemeTarihi >= startDate && o.OdemeTarihi <= endDate)
            .ToListAsync();
    }
}
