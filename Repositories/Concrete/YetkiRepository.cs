using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.KullaniciYetki;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class YetkiRepository : GenericRepository<Yetki>, IYetkiRepository
{
    public YetkiRepository(AppDbContext context) : base(context)
    {
    }
}
