using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface ITedarikciSozlesmeRepository : IGenericRepository<TedarikciSozlesme>
{
    Task<IEnumerable<TedarikciSozlesme>> GetByTedarikciIdAsync(int tedarikciId);
    Task<IEnumerable<TedarikciSozlesme>> GetBySiteIdAsync(int siteId);
}
