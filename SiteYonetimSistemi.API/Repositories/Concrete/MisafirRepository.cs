using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Guvenlik;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class MisafirRepository : GenericRepository<Misafir>, IMisafirRepository
{
    public MisafirRepository(AppDbContext context) : base(context)
    {
    }
}
