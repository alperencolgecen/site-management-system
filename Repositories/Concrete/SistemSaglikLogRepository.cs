using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Sistem;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class SistemSaglikLogRepository : GenericRepository<SistemSaglikLog>, ISistemSaglikLogRepository
{
    public SistemSaglikLogRepository(AppDbContext context) : base(context)
    {
    }
}
