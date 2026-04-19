using SiteYonetimSistemi.API.Models.TeknikBakim;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface ITalepYorumRepository : IGenericRepository<TalepYorum>
{
    Task<IEnumerable<TalepYorum>> GetByTalepIdAsync(int talepId);
}
