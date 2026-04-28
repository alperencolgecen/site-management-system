using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Rezervasyon;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class RezervasyonRepository : GenericRepository<Rezervasyon>, IRezervasyonRepository
{
    public RezervasyonRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<bool> IsTesisMusaitAsync(int tesisId, DateTime tarih, TimeSpan baslangic, TimeSpan bitis)
    {
        // Tarih ve saat çakışması kontrolü
        var cakisanVarMi = await _dbSet.AnyAsync(r => 
            r.TesisId == tesisId && 
            r.RezervasyonTarihi.Date == tarih.Date &&
            r.Durum != "iptal" &&
            ((baslangic >= r.BaslangicSaati && baslangic < r.BitisSaati) ||
             (bitis > r.BaslangicSaati && bitis <= r.BitisSaati) ||
             (baslangic <= r.BaslangicSaati && bitis >= r.BitisSaati)));
             
        return !cakisanVarMi;
    }

    public async Task<IEnumerable<Rezervasyon>> GetTesisDoluluguAsync(int tesisId, DateTime tarih)
    {
        return await _dbSet
            .Where(r => r.TesisId == tesisId && r.RezervasyonTarihi.Date == tarih.Date && r.Durum != "iptal")
            .OrderBy(r => r.BaslangicSaati)
            .ToListAsync();
    }
}
