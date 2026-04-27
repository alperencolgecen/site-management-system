using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Sistem;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class EntegrasyonLogRepository : GenericRepository<EntegrasyonLog>, IEntegrasyonLogRepository
{
    public EntegrasyonLogRepository(AppDbContext context) : base(context)
    {
    }
}
