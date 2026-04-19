using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Guvenlik;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class VardiyaRepository : GenericRepository<Vardiya>, IVardiyaRepository
{
    public VardiyaRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<Vardiya>> GetByDepartmanIdAsync(int departmanId)
    {
        return await _dbSet
            .Where(v => v.DepartmanId == departmanId)
            .ToListAsync();
    }
}
