using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Guvenlik;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IDevriyeLogService
{
    Task<ApiResponse<IEnumerable<DevriyeLogResponseDto>>> GetAllAsync();
    Task<ApiResponse<DevriyeLogResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<DevriyeLogResponseDto>> CreateAsync(DevriyeLogCreateDto dto);
    Task<ApiResponse<DevriyeLogResponseDto>> UpdateAsync(int id, DevriyeLogUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
