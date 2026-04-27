using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Rezervasyon;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class EkipmanKiralamaRepository : GenericRepository<EkipmanKiralama>, IEkipmanKiralamaRepository
{
    public EkipmanKiralamaRepository(AppDbContext context) : base(context)
    {
    }
}
