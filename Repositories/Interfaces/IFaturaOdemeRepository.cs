using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IFaturaOdemeRepository : IGenericRepository<FaturaOdeme>
{
    Task<IEnumerable<FaturaOdeme>> GetByFaturaIdAsync(int faturaId);
}
