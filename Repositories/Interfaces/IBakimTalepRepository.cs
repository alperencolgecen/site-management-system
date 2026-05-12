using SiteYonetimSistemi.API.Models.TeknikBakim;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IBakimTalepRepository : IGenericRepository<BakimTalep>
{
    Task<IEnumerable<BakimTalep>> GetAcikTaleplerAsync(int siteId);
    Task<BakimTalep?> GetByTalepNoAsync(string talepNo);
    Task<IEnumerable<BakimTalep>> GetPersonelTaleplerAsync(int personelId);
}
