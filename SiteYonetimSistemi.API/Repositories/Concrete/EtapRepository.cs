using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class EtapRepository : GenericRepository<Etap>, IEtapRepository
{
    public EtapRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<Etap>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet
            .Where(e => e.SiteId == siteId)
            .ToListAsync();
    }
}
