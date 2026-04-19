using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.KullaniciYetki;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class IpBeyazListeRepository : GenericRepository<IpBeyazListe>, IIpBeyazListeRepository
{
    public IpBeyazListeRepository(AppDbContext context) : base(context)
    {
    }
}
