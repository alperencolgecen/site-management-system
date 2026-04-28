using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class BorcTakipRepository : GenericRepository<BorcTakip>, IBorcTakipRepository
{
    public BorcTakipRepository(AppDbContext context) : base(context)
    {
    }
}
