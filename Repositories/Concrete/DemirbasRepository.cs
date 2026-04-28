using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.TeknikBakim;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class DemirbasRepository : GenericRepository<Demirbas>, IDemirbasRepository
{
    public DemirbasRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<Demirbas>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet
            .Where(d => d.SiteId == siteId)
            .ToListAsync();
    }

    public async Task<IEnumerable<Demirbas>> GetByOrtakAlanIdAsync(int ortakAlanId)
    {
        return await _dbSet
            .Where(d => d.OrtakAlanId == ortakAlanId)
            .ToListAsync();
    }
}
