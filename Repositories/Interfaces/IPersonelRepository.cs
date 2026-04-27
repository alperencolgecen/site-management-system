using SiteYonetimSistemi.API.Models.Guvenlik;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IPersonelRepository : IGenericRepository<Personel>
{
    Task<IEnumerable<Personel>> GetBySiteIdAsync(int siteId);
    Task<IEnumerable<Personel>> GetByDepartmanIdAsync(int departmanId);
}
