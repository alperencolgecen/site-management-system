using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Anket;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class OylamaSistemRepository : GenericRepository<OylamaSistem>, IOylamaSistemRepository
{
    public OylamaSistemRepository(AppDbContext context) : base(context)
    {
    }
}
