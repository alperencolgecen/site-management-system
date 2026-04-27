using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class YevmiyeFisRepository : GenericRepository<YevmiyeFis>, IYevmiyeFisRepository
{
    public YevmiyeFisRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<YevmiyeFis>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet
            .Where(y => y.SiteId == siteId)
            .ToListAsync();
    }
}
