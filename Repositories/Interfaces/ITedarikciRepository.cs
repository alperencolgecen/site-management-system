using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface ITedarikciRepository : IGenericRepository<Tedarikci>
{
    Task<IEnumerable<Tedarikci>> GetBySiteIdAsync(int siteId);
    Task<IEnumerable<Tedarikci>> GetByKategoriAsync(string kategori);
}
