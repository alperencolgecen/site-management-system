using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Anket;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class YonetimKuruluKararRepository : GenericRepository<YonetimKuruluKarar>, IYonetimKuruluKararRepository
{
    public YonetimKuruluKararRepository(AppDbContext context) : base(context)
    {
    }
}
