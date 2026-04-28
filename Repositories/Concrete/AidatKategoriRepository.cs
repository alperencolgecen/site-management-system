using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class AidatKategoriRepository : GenericRepository<AidatKategori>, IAidatKategoriRepository
{
    public AidatKategoriRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<AidatKategori>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet
            .Where(a => a.SiteId == siteId)
            .ToListAsync();
    }
}
