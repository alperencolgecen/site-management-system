using SiteYonetimSistemi.API.Models.Rezervasyon;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface ITesisUyelikRepository : IGenericRepository<TesisUyelik>
{
    Task<IEnumerable<TesisUyelik>> GetBySakinIdAsync(int sakinId);
}
