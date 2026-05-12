using SiteYonetimSistemi.API.Models.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface ITasinmaKayitRepository : IGenericRepository<TasinmaKayit>
{
    Task<IEnumerable<TasinmaKayit>> GetByBirimIdAsync(int birimId);
    Task<IEnumerable<TasinmaKayit>> GetBySakinIdAsync(int sakinId);
}
