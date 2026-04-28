using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class OrtakAlanRepository : GenericRepository<OrtakAlan>, IOrtakAlanRepository
{
    public OrtakAlanRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<OrtakAlan>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet
            .Where(o => o.SiteId == siteId)
            .ToListAsync();
    }

    public async Task<IEnumerable<OrtakAlan>> GetByBlokIdAsync(int blokId)
    {
        return await _dbSet
            .Where(o => o.BlokId == blokId)
            .ToListAsync();
    }
}
