using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.TeknikBakim;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class BakimPlanRepository : GenericRepository<BakimPlan>, IBakimPlanRepository
{
    public BakimPlanRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<BakimPlan>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet
            .Where(b => b.SiteId == siteId)
            .ToListAsync();
    }

    public async Task<IEnumerable<BakimPlan>> GetByDemirbasIdAsync(int demirbasId)
    {
        return await _dbSet
            .Where(b => b.DemirbasId == demirbasId)
            .ToListAsync();
    }

    public async Task<IEnumerable<BakimPlan>> GetActivePlansAsync()
    {
        return await _dbSet
            .Where(b => b.AktifMi)
            .ToListAsync();
    }
}
