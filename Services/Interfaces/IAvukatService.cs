using SiteYonetimSistemi.API.DTOs.Muhasebe;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IAvukatService
{
    Task<ApiResponse<IEnumerable<AvukatResponseDto>>> GetAllAsync();
    Task<ApiResponse<AvukatResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<AvukatResponseDto>> CreateAsync(AvukatCreateDto dto);
    Task<ApiResponse<AvukatResponseDto>> UpdateAsync(int id, AvukatUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
