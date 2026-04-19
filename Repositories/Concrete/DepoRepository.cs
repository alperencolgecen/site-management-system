using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class DepoRepository : GenericRepository<Depo>, IDepoRepository
{
    public DepoRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<Depo>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet.Where(d => d.SiteId == siteId).ToListAsync();
    }

    public async Task<IEnumerable<Depo>> GetByBlokIdAsync(int blokId)
    {
        return await _dbSet.Where(d => d.BlokId == blokId).ToListAsync();
    }
}
