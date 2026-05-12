using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.AkilliBina;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class IOTUyariRepository : GenericRepository<IOTUyari>, IIOTUyariRepository
{
    public IOTUyariRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<IOTUyari>> GetByCihazIdAsync(int cihazId)
    {
        return await _dbSet.Where(i => i.CihazId == cihazId).ToListAsync();
    }
}
