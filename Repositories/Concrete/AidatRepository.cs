using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class AidatRepository : GenericRepository<AidatTahakkuk>, IAidatRepository
{
    public AidatRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<AidatTahakkuk>> GetGecikmisAidatlarAsync(int siteId)
    {
        return await _dbSet
            .Where(a => a.SiteId == siteId && a.Durum != "odendi" && a.SonOdemeTarihi < DateTime.Now)
            .ToListAsync();
    }

    public async Task<decimal> GetToplamBorcAsync(int birimId)
    {
        return await _dbSet
            .Where(a => a.BirimId == birimId && a.Durum != "odendi")
            .SumAsync(a => a.Tutar - a.OdenenTutar);
    }

    public async Task<IEnumerable<AidatTahakkuk>> GetBirimAidatlariAsync(int birimId, int yil)
    {
        return await _dbSet
            .Where(a => a.BirimId == birimId && a.DonemYil == yil)
            .ToListAsync();
    }
}
