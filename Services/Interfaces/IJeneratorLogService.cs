using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Enerji;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IJeneratorLogService
{
    Task<ApiResponse<IEnumerable<JeneratorLogResponseDto>>> GetAllAsync();
    Task<ApiResponse<JeneratorLogResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<JeneratorLogResponseDto>> CreateAsync(JeneratorLogCreateDto dto);
    Task<ApiResponse<JeneratorLogResponseDto>> UpdateAsync(int id, JeneratorLogUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
