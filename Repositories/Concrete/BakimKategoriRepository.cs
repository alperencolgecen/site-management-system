using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.TeknikBakim;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class BakimKategoriRepository : GenericRepository<BakimKategori>, IBakimKategoriRepository
{
    public BakimKategoriRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<BakimKategori>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet
            .Where(b => b.SiteId == siteId)
            .ToListAsync();
    }
}
