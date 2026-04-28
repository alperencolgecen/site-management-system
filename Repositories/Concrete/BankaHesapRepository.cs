using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class BankaHesapRepository : GenericRepository<BankaHesap>, IBankaHesapRepository
{
    public BankaHesapRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<BankaHesap>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet
            .Where(b => b.SiteId == siteId)
            .ToListAsync();
    }

    public async Task<BankaHesap?> GetByIBANAsync(string iban)
    {
        return await _dbSet
            .FirstOrDefaultAsync(b => b.IBAN == iban);
    }
}
