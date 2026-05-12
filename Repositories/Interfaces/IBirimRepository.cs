using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IBirimRepository : IGenericRepository<Birim>
{
    Task<IEnumerable<Birim>> GetByBlokIdAsync(int blokId);
    Task<IEnumerable<Birim>> GetBySiteIdAsync(int siteId);
    Task<Birim?> GetByBirimNoAsync(int blokId, string birimNo);
}
