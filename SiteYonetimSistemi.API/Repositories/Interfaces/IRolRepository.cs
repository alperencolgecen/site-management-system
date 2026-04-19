using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IRolRepository : IGenericRepository<Rol>
{
    Task<Rol?> GetByRolAdiAsync(string rolAdi);
    Task<IEnumerable<Rol>> GetSystemRolesAsync();
}
