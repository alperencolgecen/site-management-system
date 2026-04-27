using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class MaliYilRepository : GenericRepository<MaliYil>, IMaliYilRepository
{
    public MaliYilRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<MaliYil?> GetBySiteAndYilAsync(int siteId, int yil)
    {
        return await _dbSet.FirstOrDefaultAsync(m => m.SiteId == siteId && m.Yil == yil);
    }

    public async Task<IEnumerable<MaliYil>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet.Where(m => m.SiteId == siteId).ToListAsync();
    }
}
