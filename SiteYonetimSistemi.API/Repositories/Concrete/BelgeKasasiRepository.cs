using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Sistem;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class BelgeKasasiRepository : GenericRepository<BelgeKasasi>, IBelgeKasasiRepository
{
    public BelgeKasasiRepository(AppDbContext context) : base(context)
    {
    }
}
