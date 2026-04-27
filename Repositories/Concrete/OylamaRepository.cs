using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Anket;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class OylamaRepository : GenericRepository<Oylama>, IOylamaRepository
{
    public OylamaRepository(AppDbContext context) : base(context)
    {
    }
}
