using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.TeknikBakim;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class IsEmriParcaRepository : GenericRepository<IsEmriParca>, IIsEmriParcaRepository
{
    public IsEmriParcaRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<IsEmriParca>> GetByIsEmriIdAsync(int isEmriId)
    {
        return await _dbSet.Where(i => i.IsEmriId == isEmriId).ToListAsync();
    }
}
