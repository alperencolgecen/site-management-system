using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Guvenlik;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class ZiyaretciKaraListeRepository : GenericRepository<ZiyaretciKaraListe>, IZiyaretciKaraListeRepository
{
    public ZiyaretciKaraListeRepository(AppDbContext context) : base(context)
    {
    }
}
