using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class SiteRepository : GenericRepository<Site>, ISiteRepository
{
    public SiteRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<Site?> GetBySiteAdiAsync(string siteAdi)
    {
        return await _dbSet
            .FirstOrDefaultAsync(s => s.SiteAdi == siteAdi);
    }

    public async Task<bool> SiteExistsAsync(string siteAdi)
    {
        return await _dbSet.AnyAsync(s => s.SiteAdi == siteAdi);
    }
}
