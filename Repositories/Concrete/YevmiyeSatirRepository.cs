using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class YevmiyeSatirRepository : GenericRepository<YevmiyeSatir>, IYevmiyeSatirRepository
{
    public YevmiyeSatirRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<YevmiyeSatir>> GetByYevmiyeFisIdAsync(int yevmiyeFisId)
    {
        return await _dbSet.Where(y => y.YevmiyeFisId == yevmiyeFisId).ToListAsync();
    }
}
