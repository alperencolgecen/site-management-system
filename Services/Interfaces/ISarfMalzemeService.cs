using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.TeknikBakim;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface ISarfMalzemeService
{
    Task<ApiResponse<IEnumerable<SarfMalzemeResponseDto>>> GetAllAsync();
    Task<ApiResponse<SarfMalzemeResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<SarfMalzemeResponseDto>> CreateAsync(SarfMalzemeCreateDto dto);
    Task<ApiResponse<SarfMalzemeResponseDto>> UpdateAsync(int id, SarfMalzemeUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
