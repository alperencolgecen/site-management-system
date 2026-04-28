using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Rezervasyon;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class EkipmanKatalogRepository : GenericRepository<EkipmanKatalog>, IEkipmanKatalogRepository
{
    public EkipmanKatalogRepository(AppDbContext context) : base(context)
    {
    }
}
