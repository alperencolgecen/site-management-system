using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class OtoparkAlaniRepository : GenericRepository<OtoparkAlani>, IOtoparkAlaniRepository
{
    public OtoparkAlaniRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<OtoparkAlani>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet.Where(o => o.SiteId == siteId).ToListAsync();
    }

    public async Task<IEnumerable<OtoparkAlani>> GetByBlokIdAsync(int blokId)
    {
        return await _dbSet.Where(o => o.BlokId == blokId).ToListAsync();
    }

    public async Task<IEnumerable<OtoparkAlani>> GetBosParkAlanlariAsync(int siteId)
    {
        return await _dbSet.Where(o => o.SiteId == siteId && o.AtanmisBirimId == null).ToListAsync();
    }
}
