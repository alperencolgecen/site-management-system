using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Rezervasyon;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IRezervasyonService
{
    Task<ApiResponse<IEnumerable<RezervasyonResponseDto>>> GetAllAsync();
    Task<ApiResponse<RezervasyonResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<RezervasyonResponseDto>> CreateAsync(RezervasyonCreateDto dto);
    Task<ApiResponse<RezervasyonResponseDto>> UpdateAsync(int id, RezervasyonUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
    Task<ApiResponse<bool>> GetMusaitlikAsync(int tesisId, DateTime tarih, TimeSpan baslangicSaati, TimeSpan bitisSaati);
}
