using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class HukukiTakipRepository : GenericRepository<HukukiTakip>, IHukukiTakipRepository
{
    public HukukiTakipRepository(AppDbContext context) : base(context)
    {
    }
}
