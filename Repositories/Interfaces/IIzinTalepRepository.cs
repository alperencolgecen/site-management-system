using SiteYonetimSistemi.API.Models.Guvenlik;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IIzinTalepRepository : IGenericRepository<IzinTalep>
{
    Task<IEnumerable<IzinTalep>> GetByPersonelIdAsync(int personelId);
}
