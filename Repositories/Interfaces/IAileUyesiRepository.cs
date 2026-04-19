using SiteYonetimSistemi.API.Models.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IAileUyesiRepository : IGenericRepository<AileUyesi>
{
    Task<IEnumerable<AileUyesi>> GetBySakinIdAsync(int sakinId);
}
