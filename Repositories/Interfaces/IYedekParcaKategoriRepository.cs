using SiteYonetimSistemi.API.Models.TeknikBakim;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IYedekParcaKategoriRepository : IGenericRepository<YedekParcaKategori>
{
    Task<IEnumerable<YedekParcaKategori>> GetBySiteIdAsync(int siteId);
}
