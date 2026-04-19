using SiteYonetimSistemi.API.Models.Rezervasyon;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IUyelikPaketRepository : IGenericRepository<UyelikPaket>
{
    Task<IEnumerable<UyelikPaket>> GetBySiteIdAsync(int siteId);
    Task<IEnumerable<UyelikPaket>> GetActivePaketlerAsync();
}
