using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Anket;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class GenelToplantiRepository : GenericRepository<GenelToplanti>, IGenelToplantiRepository
{
    public GenelToplantiRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<GenelToplanti>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet.Where(g => g.SiteId == siteId).ToListAsync();
    }
}
