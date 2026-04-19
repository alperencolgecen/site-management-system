using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class GiderRepository : GenericRepository<Gider>, IGiderRepository
{
    public GiderRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<Gider>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet.Where(g => g.SiteId == siteId).ToListAsync();
    }

    public async Task<IEnumerable<Gider>> GetByGiderKategoriIdAsync(int giderKategoriId)
    {
        return await _dbSet.Where(g => g.GiderKategoriId == giderKategoriId).ToListAsync();
    }
}
