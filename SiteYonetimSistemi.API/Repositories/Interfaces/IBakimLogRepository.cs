using SiteYonetimSistemi.API.Models.TeknikBakim;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IBakimLogRepository : IGenericRepository<BakimLog>
{
    Task<IEnumerable<BakimLog>> GetByPlanIdAsync(int planId);
}
