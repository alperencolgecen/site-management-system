using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.SiteYapisi;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IOtoparkAlaniService
{
    Task<ApiResponse<IEnumerable<OtoparkAlaniResponseDto>>> GetAllAsync();
    Task<ApiResponse<OtoparkAlaniResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<OtoparkAlaniResponseDto>> CreateAsync(OtoparkAlaniCreateDto dto);
    Task<ApiResponse<OtoparkAlaniResponseDto>> UpdateAsync(int id, OtoparkAlaniUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
