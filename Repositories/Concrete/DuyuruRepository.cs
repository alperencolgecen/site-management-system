using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Iletisim;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class DuyuruRepository : GenericRepository<Duyuru>, IDuyuruRepository
{
    public DuyuruRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<Duyuru>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet
            .Where(d => d.SiteId == siteId)
            .ToListAsync();
    }

    public async Task<IEnumerable<Duyuru>> GetActiveDuyurularAsync()
    {
        var now = DateTime.Now;
        return await _dbSet
            .Where(d => d.YayinTarihi <= now && (d.SonGecerlilikTarihi == null || d.SonGecerlilikTarihi >= now))
            .ToListAsync();
    }

    public async Task<IEnumerable<Duyuru>> GetSabitDuyurularAsync()
    {
        return await _dbSet
            .Where(d => d.SabitlendiMi)
            .ToListAsync();
    }
}
