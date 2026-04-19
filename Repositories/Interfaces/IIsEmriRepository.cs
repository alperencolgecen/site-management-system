using SiteYonetimSistemi.API.Models.TeknikBakim;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IIsEmriRepository : IGenericRepository<IsEmri>
{
    Task<IEnumerable<IsEmri>> GetByTalepIdAsync(int talepId);
    Task<IEnumerable<IsEmri>> GetByDurumAsync(string durum);
}
