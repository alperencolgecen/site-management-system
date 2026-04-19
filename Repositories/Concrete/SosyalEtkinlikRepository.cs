using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Operasyonel;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class SosyalEtkinlikRepository : GenericRepository<SosyalEtkinlik>, ISosyalEtkinlikRepository
{
    public SosyalEtkinlikRepository(AppDbContext context) : base(context)
    {
    }
}
