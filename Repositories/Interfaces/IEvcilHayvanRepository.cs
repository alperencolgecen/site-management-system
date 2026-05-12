using SiteYonetimSistemi.API.Models.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IEvcilHayvanRepository : IGenericRepository<EvcilHayvan>
{
    Task<IEnumerable<EvcilHayvan>> GetBySakinIdAsync(int sakinId);
    Task<IEnumerable<EvcilHayvan>> GetByBirimIdAsync(int birimId);
}
