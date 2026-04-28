using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IYevmiyeSatirRepository : IGenericRepository<YevmiyeSatir>
{
    Task<IEnumerable<YevmiyeSatir>> GetByYevmiyeFisIdAsync(int yevmiyeFisId);
}
