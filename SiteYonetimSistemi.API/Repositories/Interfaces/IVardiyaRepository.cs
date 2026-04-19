using SiteYonetimSistemi.API.Models.Guvenlik;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IVardiyaRepository : IGenericRepository<Vardiya>
{
    Task<IEnumerable<Vardiya>> GetByDepartmanIdAsync(int departmanId);
}
