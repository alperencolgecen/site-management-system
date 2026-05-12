using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IKullaniciRepository : IGenericRepository<Kullanici>
{
    Task<Kullanici?> GetByEpostaAsync(string eposta);
    Task<Kullanici?> GetByTCKimlikNoAsync(string tcKimlikNo);
    Task<bool> EpostaExistsAsync(string eposta);
    Task<IEnumerable<Kullanici>> GetActiveUsersAsync();
}
