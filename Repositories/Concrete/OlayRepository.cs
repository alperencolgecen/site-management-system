using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Operasyonel;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class OlayRepository : GenericRepository<Olay>, IOlayRepository
{
    public OlayRepository(AppDbContext context) : base(context)
    {
    }
}
