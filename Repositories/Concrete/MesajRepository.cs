using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Iletisim;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class MesajRepository : GenericRepository<Mesaj>, IMesajRepository
{
    public MesajRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<Mesaj>> GetByGonderenIdAsync(int gonderenId)
    {
        return await _dbSet
            .Where(m => m.GonderenId == gonderenId)
            .ToListAsync();
    }

    public async Task<IEnumerable<Mesaj>> GetByAliciIdAsync(int aliciId)
    {
        return await _dbSet
            .Where(m => m.AliciId == aliciId)
            .ToListAsync();
    }

    public async Task<IEnumerable<Mesaj>> GetOkunmamisMesajlarAsync(int aliciId)
    {
        return await _dbSet
            .Where(m => m.AliciId == aliciId && !m.OkunduMu)
            .ToListAsync();
    }
}
