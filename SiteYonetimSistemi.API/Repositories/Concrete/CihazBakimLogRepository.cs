using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.TeknikBakim;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class CihazBakimLogRepository : GenericRepository<CihazBakimLog>, ICihazBakimLogRepository
{
    public CihazBakimLogRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<CihazBakimLog>> GetByDemirbasIdAsync(int demirbasId)
    {
        return await _dbSet.Where(c => c.DemirbasId == demirbasId).ToListAsync();
    }
}
