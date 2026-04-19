using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class HesapBakiyeGunlukRepository : GenericRepository<HesapBakiyeGunluk>, IHesapBakiyeGunlukRepository
{
    public HesapBakiyeGunlukRepository(AppDbContext context) : base(context)
    {
    }
}
