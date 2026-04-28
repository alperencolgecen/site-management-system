using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.KullaniciYetki;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class KisiselVeriTalepRepository : GenericRepository<KisiselVeriTalep>, IKisiselVeriTalepRepository
{
    public KisiselVeriTalepRepository(AppDbContext context) : base(context)
    {
    }
}
