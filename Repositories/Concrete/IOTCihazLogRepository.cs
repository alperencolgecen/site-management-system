using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.AkilliBina;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class IOTCihazLogRepository : GenericRepository<IOTCihazLog>, IIOTCihazLogRepository
{
    public IOTCihazLogRepository(AppDbContext context) : base(context)
    {
    }
}
