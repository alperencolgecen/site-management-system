using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.TeknikBakim;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class IsEmriRepository : GenericRepository<IsEmri>, IIsEmriRepository
{
    public IsEmriRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<IsEmri>> GetByTalepIdAsync(int talepId)
    {
        return await _dbSet
            .Where(i => i.TalepId == talepId)
            .ToListAsync();
    }

    public async Task<IEnumerable<IsEmri>> GetByDurumAsync(string durum)
    {
        return await _dbSet
            .Where(i => i.Durum == durum)
            .ToListAsync();
    }
}
