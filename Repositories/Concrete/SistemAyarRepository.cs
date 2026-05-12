using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Sistem;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class SistemAyarRepository : GenericRepository<SistemAyar>, ISistemAyarRepository
{
    public SistemAyarRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<SistemAyar?> GetByAyarAnahtariAsync(string ayarAnahtari)
    {
        return await _dbSet.FirstOrDefaultAsync(s => s.AyarAnahtari == ayarAnahtari);
    }
}
