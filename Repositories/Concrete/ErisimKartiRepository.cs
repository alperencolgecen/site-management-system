using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class ErisimKartiRepository : GenericRepository<ErisimKarti>, IErisimKartiRepository
{
    public ErisimKartiRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<ErisimKarti?> GetByKartUIDAsync(string kartUID)
    {
        return await _dbSet
            .FirstOrDefaultAsync(e => e.KartUID == kartUID);
    }

    public async Task<IEnumerable<ErisimKarti>> GetBySakinIdAsync(int sakinId)
    {
        return await _dbSet
            .Where(e => e.SakinId == sakinId)
            .ToListAsync();
    }
}
