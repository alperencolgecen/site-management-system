using SiteYonetimSistemi.API.Models.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IMulkIyesiRepository : IGenericRepository<MulkIyesi>
{
    Task<IEnumerable<MulkIyesi>> GetByBirimIdAsync(int birimId);
    Task<IEnumerable<MulkIyesi>> GetBySakinIdAsync(int sakinId);
    Task<MulkIyesi?> GetAnaSahibiAsync(int birimId);
}
