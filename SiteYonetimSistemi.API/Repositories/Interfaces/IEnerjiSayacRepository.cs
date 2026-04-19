using SiteYonetimSistemi.API.Models.Enerji;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IEnerjiSayacRepository : IGenericRepository<EnerjiSayac>
{
    Task<IEnumerable<EnerjiSayac>> GetByBirimIdAsync(int birimId);
    Task<IEnumerable<EnerjiSayac>> GetByOrtakAlanIdAsync(int ortakAlanId);
}
