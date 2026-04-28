using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.KullaniciYetki;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class KimlikDogrulamaLogRepository : GenericRepository<KimlikDogrulamaLog>, IKimlikDogrulamaLogRepository
{
    public KimlikDogrulamaLogRepository(AppDbContext context) : base(context)
    {
    }
}
