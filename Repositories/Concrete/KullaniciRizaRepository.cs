using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.KullaniciYetki;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class KullaniciRizaRepository : GenericRepository<KullaniciRiza>, IKullaniciRizaRepository
{
    public KullaniciRizaRepository(AppDbContext context) : base(context)
    {
    }
}
