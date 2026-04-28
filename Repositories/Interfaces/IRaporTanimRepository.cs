using SiteYonetimSistemi.API.Models.Sistem;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IRaporTanimRepository : IGenericRepository<RaporTanim>
{
    Task<IEnumerable<RaporTanim>> GetBySiteIdAsync(int siteId);
}
