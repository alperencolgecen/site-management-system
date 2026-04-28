using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Anket;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class YonetimKuruluToplantiRepository : GenericRepository<YonetimKuruluToplanti>, IYonetimKuruluToplantiRepository
{
    public YonetimKuruluToplantiRepository(AppDbContext context) : base(context)
    {
    }
}
