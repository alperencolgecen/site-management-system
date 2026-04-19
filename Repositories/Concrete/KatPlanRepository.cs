using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class KatPlanRepository : GenericRepository<KatPlan>, IKatinPlanRepository
{
    public KatPlanRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<KatPlan>> GetByBlokIdAsync(int blokId)
    {
        return await _dbSet.Where(k => k.BlokId == blokId).ToListAsync();
    }
}
