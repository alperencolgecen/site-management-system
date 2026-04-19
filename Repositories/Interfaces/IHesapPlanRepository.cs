using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IHesapPlanRepository : IGenericRepository<HesapPlan>
{
    Task<HesapPlan?> GetByHesapKoduAsync(string hesapKodu);
}
