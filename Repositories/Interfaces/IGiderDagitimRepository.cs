using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IGiderDagitimRepository : IGenericRepository<GiderDagitim>
{
    Task<IEnumerable<GiderDagitim>> GetByGiderIdAsync(int giderId);
}
