using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Operasyonel;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class EpostaSablonRepository : GenericRepository<EpostaSablon>, IEpostaSablonRepository
{
    public EpostaSablonRepository(AppDbContext context) : base(context)
    {
    }
}
