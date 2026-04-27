using SiteYonetimSistemi.API.Models.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IErisimKartiRepository : IGenericRepository<ErisimKarti>
{
    Task<ErisimKarti?> GetByKartUIDAsync(string kartUID);
    Task<IEnumerable<ErisimKarti>> GetBySakinIdAsync(int sakinId);
}
