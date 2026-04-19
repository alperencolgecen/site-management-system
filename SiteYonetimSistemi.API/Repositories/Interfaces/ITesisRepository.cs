using SiteYonetimSistemi.API.Models.Rezervasyon;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface ITesisRepository : IGenericRepository<Tesis>
{
    Task<IEnumerable<Tesis>> GetBySiteIdAsync(int siteId);
    Task<IEnumerable<Tesis>> GetActiveTesislerAsync();
}
