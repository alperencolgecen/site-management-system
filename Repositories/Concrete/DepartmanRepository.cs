using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Guvenlik;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class DepartmanRepository : GenericRepository<Departman>, IDepartmanRepository
{
    public DepartmanRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<Departman>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet
            .Where(d => d.SiteId == siteId)
            .ToListAsync();
    }
}
