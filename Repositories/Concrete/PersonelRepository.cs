using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Guvenlik;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class PersonelRepository : GenericRepository<Personel>, IPersonelRepository
{
    public PersonelRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<Personel>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet
            .Where(p => p.SiteId == siteId)
            .ToListAsync();
    }

    public async Task<IEnumerable<Personel>> GetByDepartmanIdAsync(int departmanId)
    {
        return await _dbSet
            .Where(p => p.DepartmanId == departmanId)
            .ToListAsync();
    }
}
