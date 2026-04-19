using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface ISiteRepository : IGenericRepository<Site>
{
    Task<Site?> GetBySiteAdiAsync(string siteAdi);
    Task<bool> SiteExistsAsync(string siteAdi);
}
