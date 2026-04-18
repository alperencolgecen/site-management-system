using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Muhasebe;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IGiderService
{
    Task<ApiResponse<IEnumerable<GiderResponseDto>>> GetAllAsync();
    Task<ApiResponse<GiderResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<GiderResponseDto>> CreateAsync(GiderCreateDto dto);
    Task<ApiResponse<GiderResponseDto>> UpdateAsync(int id, GiderUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
