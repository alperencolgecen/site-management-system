using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class HukukiIhtarRepository : GenericRepository<HukukiIhtar>, IHukukiIhtarRepository
{
    public HukukiIhtarRepository(AppDbContext context) : base(context)
    {
    }
}
