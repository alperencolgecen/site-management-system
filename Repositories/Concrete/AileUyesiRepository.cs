using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class AileUyesiRepository : GenericRepository<AileUyesi>, IAileUyesiRepository
{
    public AileUyesiRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<AileUyesi>> GetBySakinIdAsync(int sakinId)
    {
        return await _dbSet
            .Where(a => a.SakinId == sakinId)
            .ToListAsync();
    }
}
