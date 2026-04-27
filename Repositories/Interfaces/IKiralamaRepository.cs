using SiteYonetimSistemi.API.Models.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IKiralamaRepository : IGenericRepository<Kiralama>
{
    Task<IEnumerable<Kiralama>> GetByBirimIdAsync(int birimId);
    Task<IEnumerable<Kiralama>> GetByKiraciIdAsync(int kiraciId);
    Task<IEnumerable<Kiralama>> GetActiveKiralamalarAsync();
}
