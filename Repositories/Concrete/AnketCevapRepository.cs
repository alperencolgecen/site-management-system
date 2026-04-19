using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Anket;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class AnketCevapRepository : GenericRepository<AnketCevap>, IAnketCevapRepository
{
    public AnketCevapRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<AnketCevap>> GetByAnketIdAsync(int anketId)
    {
        return await _dbSet.Where(a => a.AnketId == anketId).ToListAsync();
    }

    public async Task<IEnumerable<AnketCevap>> GetBySakinIdAsync(int sakinId)
    {
        return await _dbSet.Where(a => a.SakinId == sakinId).ToListAsync();
    }
}
