using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.KullaniciYetki;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class RolRepository : GenericRepository<Rol>, IRolRepository
{
    public RolRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<Rol?> GetByRolAdiAsync(string rolAdi)
    {
        return await _dbSet
            .FirstOrDefaultAsync(r => r.RolAdi == rolAdi);
    }

    public async Task<IEnumerable<Rol>> GetSystemRolesAsync()
    {
        return await _dbSet
            .Where(r => r.SistemRolumu)
            .ToListAsync();
    }
}
