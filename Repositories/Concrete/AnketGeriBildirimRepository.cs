using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Anket;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class AnketGeriBildirimRepository : GenericRepository<AnketGeriBildirim>, IAnketGeriBildirimRepository
{
    public AnketGeriBildirimRepository(AppDbContext context) : base(context)
    {
    }
}
