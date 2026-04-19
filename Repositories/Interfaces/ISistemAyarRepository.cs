using SiteYonetimSistemi.API.Models.Sistem;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface ISistemAyarRepository : IGenericRepository<SistemAyar>
{
    Task<SistemAyar?> GetByAyarAnahtariAsync(string ayarAnahtari);
}
