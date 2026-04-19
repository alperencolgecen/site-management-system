using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class KasaIslemRepository : GenericRepository<KasaIslem>, IKasaIslemRepository
{
    public KasaIslemRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<KasaIslem>> GetByKasaSandikIdAsync(int kasaSandikId)
    {
        return await _dbSet.Where(k => k.KasaSandikId == kasaSandikId).ToListAsync();
    }
}
