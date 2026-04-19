using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class SakinRepository : GenericRepository<Sakin>, ISakinRepository
{
    public SakinRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<Sakin?> GetByTCKimlikNoAsync(string tcKimlikNo)
    {
        return await _dbSet
            .FirstOrDefaultAsync(s => s.TCKimlikNo == tcKimlikNo);
    }

    public async Task<IEnumerable<Sakin>> GetBirimSakinleriAsync(int birimId)
    {
        var mulkSahipleri = await _context.Set<MulkIyesi>()
            .Where(m => m.BirimId == birimId)
            .Include(m => m.Sakin)
            .Select(m => m.Sakin!)
            .ToListAsync();

        var kiracilar = await _context.Set<Kiralama>()
            .Where(k => k.BirimId == birimId && k.AktifMi)
            .Include(k => k.Kiraci)
            .Select(k => k.Kiraci!)
            .ToListAsync();

        return mulkSahipleri.Concat(kiracilar).DistinctBy(s => s.Id).ToList();
    }
}
