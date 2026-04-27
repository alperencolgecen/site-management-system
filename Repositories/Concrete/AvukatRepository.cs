using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class AvukatRepository : GenericRepository<Avukat>, IAvukatRepository
{
    public AvukatRepository(AppDbContext context) : base(context)
    {
    }
}
