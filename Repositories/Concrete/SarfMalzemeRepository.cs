using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.TeknikBakim;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class SarfMalzemeRepository : GenericRepository<SarfMalzeme>, ISarfMalzemeRepository
{
    public SarfMalzemeRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<SarfMalzeme>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet.Where(s => s.SiteId == siteId).ToListAsync();
    }
}
