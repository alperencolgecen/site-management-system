using SiteYonetimSistemi.API.Models.TeknikBakim;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IBakimPlanRepository : IGenericRepository<BakimPlan>
{
    Task<IEnumerable<BakimPlan>> GetBySiteIdAsync(int siteId);
    Task<IEnumerable<BakimPlan>> GetByDemirbasIdAsync(int demirbasId);
    Task<IEnumerable<BakimPlan>> GetActivePlansAsync();
}
