using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Sistem;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class BildirimSablonRepository : GenericRepository<BildirimSablon>, IBildirimSablonRepository
{
    public BildirimSablonRepository(AppDbContext context) : base(context)
    {
    }
}
