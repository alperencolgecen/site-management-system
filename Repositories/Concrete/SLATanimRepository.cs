using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.TeknikBakim;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class SLATanimRepository : GenericRepository<SLATanim>, ISLATanimRepository
{
    public SLATanimRepository(AppDbContext context) : base(context)
    {
    }
}
