using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IYevmiyeFisRepository : IGenericRepository<YevmiyeFis>
{
    Task<IEnumerable<YevmiyeFis>> GetBySiteIdAsync(int siteId);
}
