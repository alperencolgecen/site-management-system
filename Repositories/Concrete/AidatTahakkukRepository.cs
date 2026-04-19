using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class AidatTahakkukRepository : GenericRepository<AidatTahakkuk>, IAidatTahakkukRepository
{
    public AidatTahakkukRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<AidatTahakkuk>> GetByBirimIdAsync(int birimId)
    {
        return await _dbSet.Where(a => a.BirimId == birimId).ToListAsync();
    }

    public async Task<IEnumerable<AidatTahakkuk>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet.Where(a => a.SiteId == siteId).ToListAsync();
    }

    public async Task<IEnumerable<AidatTahakkuk>> GetOdenmemisTahakkuklarAsync(int birimId)
    {
        return await _dbSet.Where(a => a.BirimId == birimId && a.Tutar - a.OdenenTutar > 0).ToListAsync();
    }
}
