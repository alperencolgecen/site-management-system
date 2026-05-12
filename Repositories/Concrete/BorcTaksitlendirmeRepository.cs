using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class BorcTaksitlendirmeRepository : GenericRepository<BorcTaksitlendirme>, IBorcTaksitlendirmeRepository
{
    public BorcTaksitlendirmeRepository(AppDbContext context) : base(context)
    {
    }
}
