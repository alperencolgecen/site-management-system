using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Iletisim;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class BildirimLogRepository : GenericRepository<BildirimLog>, IBildirimLogRepository
{
    public BildirimLogRepository(AppDbContext context) : base(context)
    {
    }
}
