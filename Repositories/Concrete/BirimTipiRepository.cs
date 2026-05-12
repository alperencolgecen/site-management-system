using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class BirimTipiRepository : GenericRepository<BirimTipi>, IBirimTipiRepository
{
    public BirimTipiRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<BirimTipi?> GetByKodAsync(string kod)
    {
        return await _dbSet.FirstOrDefaultAsync(b => b.Kod == kod);
    }
}
