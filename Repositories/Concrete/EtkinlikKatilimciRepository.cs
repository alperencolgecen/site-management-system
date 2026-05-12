using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Operasyonel;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class EtkinlikKatilimciRepository : GenericRepository<EtkinlikKatilimci>, IEtkinlikKatilimciRepository
{
    public EtkinlikKatilimciRepository(AppDbContext context) : base(context)
    {
    }
}
