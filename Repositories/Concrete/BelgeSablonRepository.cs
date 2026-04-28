using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Operasyonel;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class BelgeSablonRepository : GenericRepository<BelgeSablon>, IBelgeSablonRepository
{
    public BelgeSablonRepository(AppDbContext context) : base(context)
    {
    }
}
