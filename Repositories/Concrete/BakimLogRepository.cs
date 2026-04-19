using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.TeknikBakim;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class BakimLogRepository : GenericRepository<BakimLog>, IBakimLogRepository
{
    public BakimLogRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<BakimLog>> GetByPlanIdAsync(int planId)
    {
        return await _dbSet.Where(b => b.PlanId == planId).ToListAsync();
    }
}
