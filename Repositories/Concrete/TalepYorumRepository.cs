using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.TeknikBakim;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class TalepYorumRepository : GenericRepository<TalepYorum>, ITalepYorumRepository
{
    public TalepYorumRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<TalepYorum>> GetByTalepIdAsync(int talepId)
    {
        return await _dbSet.Where(t => t.TalepId == talepId).ToListAsync();
    }
}
