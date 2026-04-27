using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class GecikmeFaizKuralRepository : GenericRepository<GecikmeFaizKural>, IGecikmeFaizKuralRepository
{
    public GecikmeFaizKuralRepository(AppDbContext context) : base(context)
    {
    }
}
