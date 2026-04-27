using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Sistem;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IDenetimLogService
{
    Task<ApiResponse<IEnumerable<DenetimLogResponseDto>>> GetAllAsync();
    Task<ApiResponse<DenetimLogResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<DenetimLogResponseDto>> CreateAsync(DenetimLogCreateDto dto);
    Task<ApiResponse<DenetimLogResponseDto>> UpdateAsync(int id, DenetimLogUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
