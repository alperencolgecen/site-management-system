using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.SiteYapisi;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface ISiteService
{
    Task<ApiResponse<IEnumerable<SiteResponseDto>>> GetAllAsync();
    Task<ApiResponse<SiteResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<SiteResponseDto>> CreateAsync(SiteCreateDto dto);
    Task<ApiResponse<SiteResponseDto>> UpdateAsync(int id, SiteUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
