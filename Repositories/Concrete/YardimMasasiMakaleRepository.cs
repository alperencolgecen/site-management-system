using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Operasyonel;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class YardimMasasiMakaleRepository : GenericRepository<YardimMasasiMakale>, IYardimMasasiMakaleRepository
{
    public YardimMasasiMakaleRepository(AppDbContext context) : base(context)
    {
    }
}
