using SiteYonetimSistemi.API.Models.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface ISakinRepository : IGenericRepository<Sakin>
{
    Task<Sakin?> GetByTCKimlikNoAsync(string tcKimlikNo);
    Task<IEnumerable<Sakin>> GetBirimSakinleriAsync(int birimId);
}
