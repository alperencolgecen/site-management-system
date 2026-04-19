using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.TeknikBakim;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IBakimPlanService
{
    Task<ApiResponse<IEnumerable<BakimPlanResponseDto>>> GetAllAsync();
    Task<ApiResponse<BakimPlanResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<BakimPlanResponseDto>> CreateAsync(BakimPlanCreateDto dto);
    Task<ApiResponse<BakimPlanResponseDto>> UpdateAsync(int id, BakimPlanUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
