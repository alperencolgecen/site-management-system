using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.KullaniciYetki;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class VeriSaklamaPolitikaRepository : GenericRepository<VeriSaklamaPolitika>, IVeriSaklamaPolitikaRepository
{
    public VeriSaklamaPolitikaRepository(AppDbContext context) : base(context)
    {
    }
}
