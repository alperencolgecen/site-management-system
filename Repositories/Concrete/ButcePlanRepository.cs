using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class ButcePlanRepository : GenericRepository<ButcePlan>, IButcePlanRepository
{
    public ButcePlanRepository(AppDbContext context) : base(context)
    {
    }
}
