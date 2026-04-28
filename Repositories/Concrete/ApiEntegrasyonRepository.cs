using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Sistem;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class ApiEntegrasyonRepository : GenericRepository<ApiEntegrasyon>, IApiEntegrasyonRepository
{
    public ApiEntegrasyonRepository(AppDbContext context) : base(context)
    {
    }
}
