using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.SiteYapisi;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IOrtakAlanService
{
    Task<ApiResponse<IEnumerable<OrtakAlanResponseDto>>> GetAllAsync();
    Task<ApiResponse<OrtakAlanResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<OrtakAlanResponseDto>> CreateAsync(OrtakAlanCreateDto dto);
    Task<ApiResponse<OrtakAlanResponseDto>> UpdateAsync(int id, OrtakAlanUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
