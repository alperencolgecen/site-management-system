using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Sistem;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class RaporTanimRepository : GenericRepository<RaporTanim>, IRaporTanimRepository
{
    public RaporTanimRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<RaporTanim>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet.Where(r => r.SiteId == siteId).ToListAsync();
    }
}
