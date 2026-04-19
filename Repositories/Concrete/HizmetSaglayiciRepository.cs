using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Operasyonel;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class HizmetSaglayiciRepository : GenericRepository<HizmetSaglayici>, IHizmetSaglayiciRepository
{
    public HizmetSaglayiciRepository(AppDbContext context) : base(context)
    {
    }
}
