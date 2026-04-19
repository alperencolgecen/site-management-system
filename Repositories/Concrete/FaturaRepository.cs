using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class FaturaRepository : GenericRepository<Fatura>, IFaturaRepository
{
    public FaturaRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<Fatura>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet
            .Where(f => f.SiteId == siteId)
            .ToListAsync();
    }

    public async Task<IEnumerable<Fatura>> GetByTedarikciIdAsync(int tedarikciId)
    {
        return await _dbSet
            .Where(f => f.TedarikciId == tedarikciId)
            .ToListAsync();
    }

    public async Task<IEnumerable<Fatura>> GetByDurumAsync(string durum)
    {
        return await _dbSet
            .Where(f => f.Durum == durum)
            .ToListAsync();
    }
}
