using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Anket;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class AnketSoruRepository : GenericRepository<AnketSoru>, IAnketSoruRepository
{
    public AnketSoruRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<AnketSoru>> GetByAnketIdAsync(int anketId)
    {
        return await _dbSet.Where(a => a.AnketId == anketId).ToListAsync();
    }
}
