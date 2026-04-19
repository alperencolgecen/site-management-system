using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Enerji;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class EnerjiSayacRepository : GenericRepository<EnerjiSayac>, IEnerjiSayacRepository
{
    public EnerjiSayacRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<EnerjiSayac>> GetByBirimIdAsync(int birimId)
    {
        return await _dbSet.Where(e => e.BirimId == birimId).ToListAsync();
    }

    public async Task<IEnumerable<EnerjiSayac>> GetByOrtakAlanIdAsync(int ortakAlanId)
    {
        return await _dbSet.Where(e => e.OrtakAlanId == ortakAlanId).ToListAsync();
    }
}
