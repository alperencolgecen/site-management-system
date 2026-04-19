using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class HesapPlanRepository : GenericRepository<HesapPlan>, IHesapPlanRepository
{
    public HesapPlanRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<HesapPlan?> GetByHesapKoduAsync(string hesapKodu)
    {
        return await _dbSet.FirstOrDefaultAsync(h => h.HesapKodu == hesapKodu);
    }
}
