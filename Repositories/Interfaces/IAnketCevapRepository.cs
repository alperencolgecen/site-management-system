using SiteYonetimSistemi.API.Models.Anket;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IAnketCevapRepository : IGenericRepository<AnketCevap>
{
    Task<IEnumerable<AnketCevap>> GetByAnketIdAsync(int anketId);
    Task<IEnumerable<AnketCevap>> GetBySakinIdAsync(int sakinId);
}
