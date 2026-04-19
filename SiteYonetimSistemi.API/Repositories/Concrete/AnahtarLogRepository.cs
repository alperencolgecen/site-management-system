using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Guvenlik;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class AnahtarLogRepository : GenericRepository<AnahtarLog>, IAnahtarLogRepository
{
    public AnahtarLogRepository(AppDbContext context) : base(context)
    {
    }
}
