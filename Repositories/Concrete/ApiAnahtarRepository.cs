using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Sistem;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class ApiAnahtarRepository : GenericRepository<ApiAnahtar>, IApiAnahtarRepository
{
    public ApiAnahtarRepository(AppDbContext context) : base(context)
    {
    }
}
