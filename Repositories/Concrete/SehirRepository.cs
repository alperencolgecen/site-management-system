using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Cografya;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class SehirRepository : GenericRepository<Sehir>, ISehirRepository
{
    public SehirRepository(AppDbContext context) : base(context)
    {
    }
}
