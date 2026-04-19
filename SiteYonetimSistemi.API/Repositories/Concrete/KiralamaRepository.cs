using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class KiralamaRepository : GenericRepository<Kiralama>, IKiralamaRepository
{
    public KiralamaRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<Kiralama>> GetByBirimIdAsync(int birimId)
    {
        return await _dbSet
            .Where(k => k.BirimId == birimId)
            .ToListAsync();
    }

    public async Task<IEnumerable<Kiralama>> GetByKiraciIdAsync(int kiraciId)
    {
        return await _dbSet
            .Where(k => k.KiraciId == kiraciId)
            .ToListAsync();
    }

    public async Task<IEnumerable<Kiralama>> GetActiveKiralamalarAsync()
    {
        return await _dbSet
            .Where(k => k.AktifMi)
            .ToListAsync();
    }
}
