using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Operasyonel;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class KayipBuluntuRepository : GenericRepository<KayipBuluntu>, IKayipBuluntuRepository
{
    public KayipBuluntuRepository(AppDbContext context) : base(context)
    {
    }
}
