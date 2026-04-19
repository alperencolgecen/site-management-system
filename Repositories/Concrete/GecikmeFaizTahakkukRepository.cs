using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class GecikmeFaizTahakkukRepository : GenericRepository<GecikmeFaizTahakkuk>, IGecikmeFaizTahakkukRepository
{
    public GecikmeFaizTahakkukRepository(AppDbContext context) : base(context)
    {
    }
}
