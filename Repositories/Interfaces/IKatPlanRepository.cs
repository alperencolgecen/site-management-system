using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IKatinPlanRepository : IGenericRepository<KatPlan>
{
    Task<IEnumerable<KatPlan>> GetByBlokIdAsync(int blokId);
}
