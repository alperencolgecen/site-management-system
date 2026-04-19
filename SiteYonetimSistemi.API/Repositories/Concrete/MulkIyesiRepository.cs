using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class MulkIyesiRepository : GenericRepository<MulkIyesi>, IMulkIyesiRepository
{
    public MulkIyesiRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<MulkIyesi>> GetByBirimIdAsync(int birimId)
    {
        return await _dbSet
            .Where(m => m.BirimId == birimId)
            .Include(m => m.Sakin)
            .ToListAsync();
    }

    public async Task<IEnumerable<MulkIyesi>> GetBySakinIdAsync(int sakinId)
    {
        return await _dbSet
            .Where(m => m.SakinId == sakinId)
            .Include(m => m.Birim)
            .ToListAsync();
    }

    public async Task<MulkIyesi?> GetAnaSahibiAsync(int birimId)
    {
        return await _dbSet
            .FirstOrDefaultAsync(m => m.BirimId == birimId && m.AnaSahibiMi);
    }
}
