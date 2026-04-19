using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class TedarikciSozlesmeRepository : GenericRepository<TedarikciSozlesme>, ITedarikciSozlesmeRepository
{
    public TedarikciSozlesmeRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<TedarikciSozlesme>> GetByTedarikciIdAsync(int tedarikciId)
    {
        return await _dbSet.Where(t => t.TedarikciId == tedarikciId).ToListAsync();
    }

    public async Task<IEnumerable<TedarikciSozlesme>> GetBySiteIdAsync(int siteId)
    {
        return await _dbSet.Where(t => t.SiteId == siteId).ToListAsync();
    }
}
