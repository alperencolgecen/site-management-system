using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Guvenlik;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class DevriyeLogRepository : GenericRepository<DevriyeLog>, IDevriyeLogRepository
{
    public DevriyeLogRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<DevriyeLog>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet.Where(d => d.SiteId == siteId).ToListAsync();
    }

    public async Task<IEnumerable<DevriyeLog>> GetByPersonelIdAsync(int personelId)
    {
        return await _dbSet.Where(d => d.PersonelId == personelId).ToListAsync();
    }
}
