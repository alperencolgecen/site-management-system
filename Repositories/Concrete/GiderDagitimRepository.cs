using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class GiderDagitimRepository : GenericRepository<GiderDagitim>, IGiderDagitimRepository
{
    public GiderDagitimRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<GiderDagitim>> GetByGiderIdAsync(int giderId)
    {
        return await _dbSet.Where(g => g.GiderId == giderId).ToListAsync();
    }
}
