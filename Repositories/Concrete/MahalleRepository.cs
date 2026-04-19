using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Cografya;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class MahalleRepository : GenericRepository<Mahalle>, IMahalleRepository
{
    public MahalleRepository(AppDbContext context) : base(context)
    {
    }
}
