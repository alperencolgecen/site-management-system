using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Guvenlik;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class ZiyaretciKayitRepository : GenericRepository<ZiyaretciKayit>, IZiyaretciKayitRepository
{
    public ZiyaretciKayitRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<ZiyaretciKayit>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet
            .Where(z => z.SiteId == siteId)
            .ToListAsync();
    }

    public async Task<IEnumerable<ZiyaretciKayit>> GetActiveVisitorsAsync(int siteId)
    {
        return await _dbSet
            .Where(z => z.SiteId == siteId && z.CikisZamani == null)
            .ToListAsync();
    }
}
