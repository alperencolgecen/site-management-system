using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Guvenlik;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class DevriyeRotaRepository : GenericRepository<DevriyeRota>, IDevriyeRotaRepository
{
    public DevriyeRotaRepository(AppDbContext context) : base(context)
    {
    }
}
