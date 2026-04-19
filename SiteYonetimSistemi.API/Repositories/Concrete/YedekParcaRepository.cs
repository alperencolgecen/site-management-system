using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.TeknikBakim;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class YedekParcaRepository : GenericRepository<YedekParca>, IYedekParcaRepository
{
    public YedekParcaRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<YedekParca>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet.Where(y => y.SiteId == siteId).ToListAsync();
    }

    public async Task<IEnumerable<YedekParca>> GetByKategoriIdAsync(int kategoriId)
    {
        return await _dbSet.Where(y => y.KategoriId == kategoriId).ToListAsync();
    }
}
