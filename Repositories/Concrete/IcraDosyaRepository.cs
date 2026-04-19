using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class IcraDosyaRepository : GenericRepository<IcraDosya>, IIcraDosyaRepository
{
    public IcraDosyaRepository(AppDbContext context) : base(context)
    {
    }
}
