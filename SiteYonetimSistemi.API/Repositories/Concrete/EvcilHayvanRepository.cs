using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class EvcilHayvanRepository : GenericRepository<EvcilHayvan>, IEvcilHayvanRepository
{
    public EvcilHayvanRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<EvcilHayvan>> GetBySakinIdAsync(int sakinId)
    {
        return await _dbSet.Where(e => e.SakinId == sakinId).ToListAsync();
    }

    public async Task<IEnumerable<EvcilHayvan>> GetByBirimIdAsync(int birimId)
    {
        return await _dbSet.Where(e => e.BirimId == birimId).ToListAsync();
    }
}
