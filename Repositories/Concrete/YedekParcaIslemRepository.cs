using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.TeknikBakim;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class YedekParcaIslemRepository : GenericRepository<YedekParcaIslem>, IYedekParcaIslemRepository
{
    public YedekParcaIslemRepository(AppDbContext context) : base(context)
    {
    }
}
