using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class AracRepository : GenericRepository<Arac>, IAracRepository
{
    public AracRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<Arac?> GetByPlakaAsync(string plaka)
    {
        return await _dbSet
            .FirstOrDefaultAsync(a => a.Plaka == plaka);
    }

    public async Task<IEnumerable<Arac>> GetBySakinIdAsync(int sakinId)
    {
        return await _dbSet
            .Where(a => a.SakinId == sakinId)
            .ToListAsync();
    }

    public async Task<IEnumerable<Arac>> GetByBirimIdAsync(int birimId)
    {
        return await _dbSet
            .Where(a => a.BirimId == birimId)
            .ToListAsync();
    }
}
