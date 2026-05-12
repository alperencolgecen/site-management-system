using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.KullaniciYetki;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class KullaniciRepository : GenericRepository<Kullanici>, IKullaniciRepository
{
    public KullaniciRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<Kullanici?> GetByEpostaAsync(string eposta)
    {
        return await _dbSet
            .FirstOrDefaultAsync(k => k.Eposta == eposta);
    }

    public async Task<Kullanici?> GetByTCKimlikNoAsync(string tcKimlikNo)
    {
        return await _dbSet
            .FirstOrDefaultAsync(k => k.TCKimlikNo == tcKimlikNo);
    }

    public async Task<bool> EpostaExistsAsync(string eposta)
    {
        return await _dbSet.AnyAsync(k => k.Eposta == eposta);
    }

    public async Task<IEnumerable<Kullanici>> GetActiveUsersAsync()
    {
        return await _dbSet
            .Where(k => k.AktifMi)
            .ToListAsync();
    }
}
