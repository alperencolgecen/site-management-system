using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Sistem;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class IhracatIthalatLogRepository : GenericRepository<IhracatIthalatLog>, IIhracatIthalatLogRepository
{
    public IhracatIthalatLogRepository(AppDbContext context) : base(context)
    {
    }
}
