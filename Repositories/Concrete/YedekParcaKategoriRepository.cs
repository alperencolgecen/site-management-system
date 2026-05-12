using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.TeknikBakim;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class YedekParcaKategoriRepository : GenericRepository<YedekParcaKategori>, IYedekParcaKategoriRepository
{
    public YedekParcaKategoriRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<YedekParcaKategori>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet.Where(y => y.SiteId == siteId).ToListAsync();
    }
}
