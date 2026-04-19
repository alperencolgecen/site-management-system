using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.KullaniciYetki;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class RolYetkiRepository : GenericRepository<RolYetki>, IRolYetkiRepository
{
    public RolYetkiRepository(AppDbContext context) : base(context)
    {
    }
}
