using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Rezervasyon;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class UyelikPaketRepository : GenericRepository<UyelikPaket>, IUyelikPaketRepository
{
    public UyelikPaketRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<UyelikPaket>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet
            .Where(u => u.SiteId == siteId)
            .ToListAsync();
    }

    public async Task<IEnumerable<UyelikPaket>> GetActivePaketlerAsync()
    {
        return await _dbSet
            .Where(u => u.AktifMi)
            .ToListAsync();
    }
}
