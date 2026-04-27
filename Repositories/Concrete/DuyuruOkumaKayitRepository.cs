using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Iletisim;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class DuyuruOkumaKayitRepository : GenericRepository<DuyuruOkumaKayit>, IDuyuruOkumaKayitRepository
{
    public DuyuruOkumaKayitRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<DuyuruOkumaKayit>> GetByDuyuruIdAsync(int duyuruId)
    {
        return await _dbSet.Where(d => d.DuyuruId == duyuruId).ToListAsync();
    }

    public async Task<IEnumerable<DuyuruOkumaKayit>> GetByKullaniciIdAsync(int kullaniciId)
    {
        return await _dbSet.Where(d => d.KullaniciId == kullaniciId).ToListAsync();
    }
}
