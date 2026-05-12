using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.TeknikBakim;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class BakimTalepRepository : GenericRepository<BakimTalep>, IBakimTalepRepository
{
    public BakimTalepRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<BakimTalep>> GetAcikTaleplerAsync(int siteId)
    {
        return await _dbSet
            .Where(b => b.SiteId == siteId && b.Durum != "Tamamlandi" && b.Durum != "Iptal")
            .ToListAsync();
    }

    public async Task<BakimTalep?> GetByTalepNoAsync(string talepNo)
    {
        return await _dbSet
            .FirstOrDefaultAsync(b => b.TalepNo == talepNo);
    }

    public async Task<IEnumerable<BakimTalep>> GetPersonelTaleplerAsync(int personelId)
    {
        return await _dbSet
            .Where(b => b.AtananPersonelId == personelId)
            .ToListAsync();
    }
}
