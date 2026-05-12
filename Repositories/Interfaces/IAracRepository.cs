using SiteYonetimSistemi.API.Models.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IAracRepository : IGenericRepository<Arac>
{
    Task<Arac?> GetByPlakaAsync(string plaka);
    Task<IEnumerable<Arac>> GetBySakinIdAsync(int sakinId);
    Task<IEnumerable<Arac>> GetByBirimIdAsync(int birimId);
}
