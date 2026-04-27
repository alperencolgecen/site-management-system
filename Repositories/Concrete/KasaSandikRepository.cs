using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class KasaSandikRepository : GenericRepository<KasaSandik>, IKasaSandikRepository
{
    public KasaSandikRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<KasaSandik>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet
            .Where(k => k.SiteId == siteId)
            .ToListAsync();
    }
}
