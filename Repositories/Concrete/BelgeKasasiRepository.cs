using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Operasyonel;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class BelgeKasasiRepository : GenericRepository<BelgeKasasi>, IBelgeKasasiRepository
{
    public BelgeKasasiRepository(AppDbContext context) : base(context)
    {
    }
}
