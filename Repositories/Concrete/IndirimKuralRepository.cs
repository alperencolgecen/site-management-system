using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class IndirimKuralRepository : GenericRepository<IndirimKural>, IIndirimKuralRepository
{
    public IndirimKuralRepository(AppDbContext context) : base(context)
    {
    }
}
