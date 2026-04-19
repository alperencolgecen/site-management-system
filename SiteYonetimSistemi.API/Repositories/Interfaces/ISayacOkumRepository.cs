using SiteYonetimSistemi.API.Models.Enerji;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface ISayacOkumRepository : IGenericRepository<SayacOkum>
{
    Task<IEnumerable<SayacOkum>> GetByEnerjiSayacIdAsync(int enerjiSayacId);
}
