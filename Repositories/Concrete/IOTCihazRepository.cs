using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.AkilliBina;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class IOTCihazRepository : GenericRepository<IOTCihaz>, IIOTCihazRepository
{
    public IOTCihazRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<IOTCihaz>> GetByOrtakAlanIdAsync(int ortakAlanId)
    {
        return await _dbSet.Where(i => i.OrtakAlanId == ortakAlanId).ToListAsync();
    }
}
