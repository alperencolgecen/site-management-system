using SiteYonetimSistemi.API.Models.Iletisim;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IDuyuruOkumaKayitRepository : IGenericRepository<DuyuruOkumaKayit>
{
    Task<IEnumerable<DuyuruOkumaKayit>> GetByDuyuruIdAsync(int duyuruId);
    Task<IEnumerable<DuyuruOkumaKayit>> GetByKullaniciIdAsync(int kullaniciId);
}
