using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Rezervasyon;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class TesisUyelikRepository : GenericRepository<TesisUyelik>, ITesisUyelikRepository
{
    public TesisUyelikRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<TesisUyelik>> GetBySakinIdAsync(int sakinId)
    {
        return await _dbSet.Where(t => t.SakinId == sakinId).ToListAsync();
    }
}
