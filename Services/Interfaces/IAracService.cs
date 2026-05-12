using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.KiraciYonetimi;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IAracService
{
    Task<ApiResponse<IEnumerable<AracResponseDto>>> GetAllAsync();
    Task<ApiResponse<AracResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<AracResponseDto>> CreateAsync(AracCreateDto dto);
    Task<ApiResponse<AracResponseDto>> UpdateAsync(int id, AracUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
    Task<ApiResponse<IEnumerable<AracResponseDto>>> GetBySakinIdAsync(int sakinId);
}
