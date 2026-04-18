using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Iletisim;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IBildirimLogService
{
    Task<ApiResponse<IEnumerable<BildirimLogResponseDto>>> GetAllAsync();
    Task<ApiResponse<BildirimLogResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<BildirimLogResponseDto>> CreateAsync(BildirimLogCreateDto dto);
    Task<ApiResponse<BildirimLogResponseDto>> UpdateAsync(int id, BildirimLogUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
