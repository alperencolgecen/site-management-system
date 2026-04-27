using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Guvenlik;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class PlakaTanimaOlayRepository : GenericRepository<PlakaTanimaOlay>, IPlakaTanimaOlayRepository
{
    public PlakaTanimaOlayRepository(AppDbContext context) : base(context)
    {
    }
}
