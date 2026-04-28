using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class TasinmaKayitRepository : GenericRepository<TasinmaKayit>, ITasinmaKayitRepository
{
    public TasinmaKayitRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<TasinmaKayit>> GetByBirimIdAsync(int birimId)
    {
        return await _dbSet.Where(t => t.BirimId == birimId).ToListAsync();
    }

    public async Task<IEnumerable<TasinmaKayit>> GetBySakinIdAsync(int sakinId)
    {
        return await _dbSet.Where(t => t.SakinId == sakinId).ToListAsync();
    }
}
