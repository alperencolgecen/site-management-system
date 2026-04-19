using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.TeknikBakim;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class SarfMalzemeIslemRepository : GenericRepository<SarfMalzemeIslem>, ISarfMalzemeIslemRepository
{
    public SarfMalzemeIslemRepository(AppDbContext context) : base(context)
    {
    }
}
