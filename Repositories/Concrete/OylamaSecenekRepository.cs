using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Anket;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class OylamaSecenekRepository : GenericRepository<OylamaSecenek>, IOylamaSecenekRepository
{
    public OylamaSecenekRepository(AppDbContext context) : base(context)
    {
    }
}
