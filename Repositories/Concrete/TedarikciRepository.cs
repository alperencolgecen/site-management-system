using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class TedarikciRepository : GenericRepository<Tedarikci>, ITedarikciRepository
{
    public TedarikciRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<Tedarikci>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet
            .Where(t => t.SiteId == siteId)
            .ToListAsync();
    }

    public async Task<IEnumerable<Tedarikci>> GetByKategoriAsync(string kategori)
    {
        return await _dbSet
            .Where(t => t.Kategori == kategori)
            .ToListAsync();
    }
}
