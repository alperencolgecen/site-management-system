using SiteYonetimSistemi.API.Models.Rezervasyon;

namespace SiteYonetimSistemi.API.Repositories.Interfaces;

public interface IRezervasyonRepository : IGenericRepository<Rezervasyon>
{
    Task<bool> IsTesisMusaitAsync(int tesisId, DateTime tarih, TimeSpan baslangic, TimeSpan bitis);
    Task<IEnumerable<Rezervasyon>> GetTesisDoluluguAsync(int tesisId, DateTime tarih);
}
