using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Sistem;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class DenetimLogRepository : GenericRepository<DenetimLog>, IDenetimLogRepository
{
    public DenetimLogRepository(AppDbContext context) : base(context)
    {
    }
}
