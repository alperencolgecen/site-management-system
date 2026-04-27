using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Muhasebe;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IOdemeService
{
    Task<ApiResponse<IEnumerable<OdemeResponseDto>>> GetAllAsync();
    Task<ApiResponse<OdemeResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<OdemeResponseDto>> CreateAsync(OdemeCreateDto dto);
    Task<ApiResponse<OdemeResponseDto>> UpdateAsync(int id, OdemeUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
