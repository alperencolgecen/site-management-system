using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Guvenlik;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class IzinTalepRepository : GenericRepository<IzinTalep>, IIzinTalepRepository
{
    public IzinTalepRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<IzinTalep>> GetByPersonelIdAsync(int personelId)
    {
        return await _dbSet.Where(i => i.PersonelId == personelId).ToListAsync();
    }
}
