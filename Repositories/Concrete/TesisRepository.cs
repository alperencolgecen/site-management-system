using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Rezervasyon;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class TesisRepository : GenericRepository<Tesis>, ITesisRepository
{
    public TesisRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<Tesis>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet
            .Where(t => t.SiteId == siteId)
            .ToListAsync();
    }

    public async Task<IEnumerable<Tesis>> GetActiveTesislerAsync()
    {
        return await _dbSet
            .Where(t => t.AktifMi)
            .ToListAsync();
    }
}
