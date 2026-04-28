using SiteYonetimSistemi.API.Models.TeknikBakim;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IIsEmriParcaRepository : IGenericRepository<IsEmriParca>
{
    Task<IEnumerable<IsEmriParca>> GetByIsEmriIdAsync(int isEmriId);
}
