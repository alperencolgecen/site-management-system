using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.KiraciYonetimi;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IErisimKartiService
{
    Task<ApiResponse<IEnumerable<ErisimKartiResponseDto>>> GetAllAsync();
    Task<ApiResponse<ErisimKartiResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<ErisimKartiResponseDto>> CreateAsync(ErisimKartiCreateDto dto);
    Task<ApiResponse<ErisimKartiResponseDto>> UpdateAsync(int id, ErisimKartiUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
