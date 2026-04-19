using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class GiderKategoriRepository : GenericRepository<GiderKategori>, IGiderKategoriRepository
{
    public GiderKategoriRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<GiderKategori>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet.Where(g => g.SiteId == siteId).ToListAsync();
    }
}
