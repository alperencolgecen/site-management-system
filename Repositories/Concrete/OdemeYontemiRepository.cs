using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class OdemeYontemiRepository : GenericRepository<OdemeYontemi>, IOdemeYontemiRepository
{
    public OdemeYontemiRepository(AppDbContext context) : base(context)
    {
    }
}
