using SiteYonetimSistemi.API.Models.TeknikBakim;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IYedekParcaRepository : IGenericRepository<YedekParca>
{
    Task<IEnumerable<YedekParca>> GetBySiteIdAsync(int siteId);
    Task<IEnumerable<YedekParca>> GetByKategoriIdAsync(int kategoriId);
}
