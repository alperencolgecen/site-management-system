using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class VergiTanimRepository : GenericRepository<VergiTanim>, IVergiTanimRepository
{
    public VergiTanimRepository(AppDbContext context) : base(context)
    {
    }
}
