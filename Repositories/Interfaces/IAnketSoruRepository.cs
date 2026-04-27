using SiteYonetimSistemi.API.Models.Anket;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IAnketSoruRepository : IGenericRepository<AnketSoru>
{
    Task<IEnumerable<AnketSoru>> GetByAnketIdAsync(int anketId);
}
