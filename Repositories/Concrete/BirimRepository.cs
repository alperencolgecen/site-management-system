using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class BirimRepository : GenericRepository<Birim>, IBirimRepository
{
    public BirimRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<Birim>> GetByBlokIdAsync(int blokId)
    {
        return await _dbSet
            .Where(b => b.BlokId == blokId)
            .ToListAsync();
    }

    public async Task<IEnumerable<Birim>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet
            .Where(b => b.SiteId == siteId)
            .ToListAsync();
    }

    public async Task<Birim?> GetByBirimNoAsync(int blokId, string birimNo)
    {
        return await _dbSet
            .FirstOrDefaultAsync(b => b.BlokId == blokId && b.BirimNo == birimNo);
    }
}
