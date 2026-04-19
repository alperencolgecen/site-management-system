using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Guvenlik;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class GirisKayitRepository : GenericRepository<GirisKayit>, IGirisKayitRepository
{
    public GirisKayitRepository(AppDbContext context) : base(context)
    {
    }
}
