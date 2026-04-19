using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class BankaIslemRepository : GenericRepository<BankaIslem>, IBankaIslemRepository
{
    public BankaIslemRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<BankaIslem>> GetByBankaHesapIdAsync(int bankaHesapId)
    {
        return await _dbSet.Where(b => b.BankaHesapId == bankaHesapId).ToListAsync();
    }
}
