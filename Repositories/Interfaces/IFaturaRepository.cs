using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IFaturaRepository : IGenericRepository<Fatura>
{
    Task<IEnumerable<Fatura>> GetBySiteIdAsync(int siteId);
    Task<IEnumerable<Fatura>> GetByTedarikciIdAsync(int tedarikciId);
    Task<IEnumerable<Fatura>> GetByDurumAsync(string durum);
}
