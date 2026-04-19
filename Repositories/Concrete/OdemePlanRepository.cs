using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class OdemePlanRepository : GenericRepository<OdemePlan>, IOdemePlanRepository
{
    public OdemePlanRepository(AppDbContext context) : base(context)
    {
    }
}
