using SiteYonetimSistemi.API.Models.AkilliBina;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IIOTUyariRepository : IGenericRepository<IOTUyari>
{
    Task<IEnumerable<IOTUyari>> GetByCihazIdAsync(int cihazId);
}
