using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Operasyonel;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IBelgeKasaService
{
    Task<ApiResponse<IEnumerable<BelgeKasaResponseDto>>> GetAllAsync();
    Task<ApiResponse<BelgeKasaResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<BelgeKasaResponseDto>> CreateAsync(BelgeKasaCreateDto dto);
    Task<ApiResponse<BelgeKasaResponseDto>> UpdateAsync(int id, BelgeKasaUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
