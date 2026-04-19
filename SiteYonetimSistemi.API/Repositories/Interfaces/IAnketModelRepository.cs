using SiteYonetimSistemi.API.Models.Anket;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IAnketModelRepository : IGenericRepository<AnketModel>
{
    Task<IEnumerable<AnketModel>> GetBySiteIdAsync(int siteId);
}
