using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Sistem;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class BildirimLogRepository : GenericRepository<BildirimLog>, IBildirimLogRepository
{
    public BildirimLogRepository(AppDbContext context) : base(context)
    {
    }
}
