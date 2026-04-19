using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Cografya;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class IlceRepository : GenericRepository<Ilce>, IIlceRepository
{
    public IlceRepository(AppDbContext context) : base(context)
    {
    }
}
