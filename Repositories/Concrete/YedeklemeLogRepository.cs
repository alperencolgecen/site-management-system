using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Sistem;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class YedeklemeLogRepository : GenericRepository<YedeklemeLog>, IYedeklemeLogRepository
{
    public YedeklemeLogRepository(AppDbContext context) : base(context)
    {
    }
}
