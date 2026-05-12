using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.KullaniciYetki;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class KullaniciRolRepository : GenericRepository<KullaniciRol>, IKullaniciRolRepository
{
    public KullaniciRolRepository(AppDbContext context) : base(context)
    {
    }
}
