using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Enerji;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class EnerjiFiyatRepository : GenericRepository<EnerjiFiyat>, IEnerjiFiyatRepository
{
    public EnerjiFiyatRepository(AppDbContext context) : base(context)
    {
    }
}
