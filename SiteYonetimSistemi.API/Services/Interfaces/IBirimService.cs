using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.SiteYapisi;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IBirimService
{
    Task<ApiResponse<IEnumerable<BirimResponseDto>>> GetAllAsync();
    Task<ApiResponse<BirimResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<BirimResponseDto>> CreateAsync(BirimCreateDto dto);
    Task<ApiResponse<BirimResponseDto>> UpdateAsync(int id, BirimUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
    Task<ApiResponse<IEnumerable<BirimResponseDto>>> GetBySiteIdAsync(int siteId);
}
