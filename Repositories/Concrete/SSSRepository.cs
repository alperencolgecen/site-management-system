using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Operasyonel;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class SSSRepository : GenericRepository<SSS>, ISSSRepository
{
    public SSSRepository(AppDbContext context) : base(context)
    {
    }
}
