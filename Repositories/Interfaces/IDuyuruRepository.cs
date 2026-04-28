using SiteYonetimSistemi.API.Models.Iletisim;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IDuyuruRepository : IGenericRepository<Duyuru>
{
    Task<IEnumerable<Duyuru>> GetBySiteIdAsync(int siteId);
    Task<IEnumerable<Duyuru>> GetActiveDuyurularAsync();
    Task<IEnumerable<Duyuru>> GetSabitDuyurularAsync();
}
