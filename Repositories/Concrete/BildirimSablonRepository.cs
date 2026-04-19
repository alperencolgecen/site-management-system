using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Iletisim;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class BildirimSablonRepository : GenericRepository<BildirimSablon>, IBildirimSablonRepository
{
    public BildirimSablonRepository(AppDbContext context) : base(context)
    {
    }
}
