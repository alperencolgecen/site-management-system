using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class BlokRepository : GenericRepository<Blok>, IBlokRepository
{
    public BlokRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<Blok>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet
            .Where(b => b.SiteId == siteId)
            .ToListAsync();
    }

    public async Task<IEnumerable<Blok>> GetByEtapIdAsync(int etapId)
    {
        return await _dbSet
            .Where(b => b.EtapId == etapId)
            .ToListAsync();
    }
}
