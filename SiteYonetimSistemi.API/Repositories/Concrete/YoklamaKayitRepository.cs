using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Guvenlik;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class YoklamaKayitRepository : GenericRepository<YoklamaKayit>, IYoklamaKayitRepository
{
    public YoklamaKayitRepository(AppDbContext context) : base(context)
    {
    }
}
