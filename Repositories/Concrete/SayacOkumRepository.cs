using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Enerji;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class SayacOkumRepository : GenericRepository<SayacOkum>, ISayacOkumRepository
{
    public SayacOkumRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<SayacOkum>> GetByEnerjiSayacIdAsync(int enerjiSayacId)
    {
        return await _dbSet.Where(s => s.EnerjiSayacId == enerjiSayacId).ToListAsync();
    }
}
