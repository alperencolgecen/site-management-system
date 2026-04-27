using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Guvenlik;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class GirisKapiRepository : GenericRepository<GirisKapi>, IGirisKapiRepository
{
    public GirisKapiRepository(AppDbContext context) : base(context)
    {
    }
}
