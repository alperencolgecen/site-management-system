using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IBirimTipiRepository : IGenericRepository<BirimTipi>
{
    Task<BirimTipi?> GetByKodAsync(string kod);
}
