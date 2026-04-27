using SiteYonetimSistemi.API.Models.TeknikBakim;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface ICihazBakimLogRepository : IGenericRepository<CihazBakimLog>
{
    Task<IEnumerable<CihazBakimLog>> GetByDemirbasIdAsync(int demirbasId);
}
