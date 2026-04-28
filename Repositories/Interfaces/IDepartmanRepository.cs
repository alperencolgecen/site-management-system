using SiteYonetimSistemi.API.Models.Guvenlik;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IDepartmanRepository : IGenericRepository<Departman>
{
    Task<IEnumerable<Departman>> GetBySiteIdAsync(int siteId);
}
