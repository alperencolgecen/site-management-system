using SiteYonetimSistemi.API.Models.Iletisim;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IMesajRepository : IGenericRepository<Mesaj>
{
    Task<IEnumerable<Mesaj>> GetByGonderenIdAsync(int gonderenId);
    Task<IEnumerable<Mesaj>> GetByAliciIdAsync(int aliciId);
    Task<IEnumerable<Mesaj>> GetOkunmamisMesajlarAsync(int aliciId);
}
