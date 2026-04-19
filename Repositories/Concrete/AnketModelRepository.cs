using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Anket;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class AnketModelRepository : GenericRepository<AnketModel>, IAnketModelRepository
{
    public AnketModelRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<AnketModel>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet.Where(a => a.SiteId == siteId).ToListAsync();
    }
}
