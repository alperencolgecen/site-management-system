using SiteYonetimSistemi.API.Models.AkilliBina;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IIOTCihazRepository : IGenericRepository<IOTCihaz>
{
    Task<IEnumerable<IOTCihaz>> GetByOrtakAlanIdAsync(int ortakAlanId);
}
