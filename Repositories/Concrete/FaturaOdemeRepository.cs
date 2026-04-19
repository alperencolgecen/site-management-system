using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class FaturaOdemeRepository : GenericRepository<FaturaOdeme>, IFaturaOdemeRepository
{
    public FaturaOdemeRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<FaturaOdeme>> GetByFaturaIdAsync(int faturaId)
    {
        return await _dbSet.Where(f => f.FaturaId == faturaId).ToListAsync();
    }
}
