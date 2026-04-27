using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Iletisim;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class BultenRepository : GenericRepository<Bulten>, IBultenRepository
{
    public BultenRepository(AppDbContext context) : base(context)
    {
    }
}
