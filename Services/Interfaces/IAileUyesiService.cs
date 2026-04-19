using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.KiraciYonetimi;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IAileUyesiService
{
    Task<ApiResponse<IEnumerable<AileUyesiResponseDto>>> GetAllAsync();
    Task<ApiResponse<AileUyesiResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<AileUyesiResponseDto>> CreateAsync(AileUyesiCreateDto dto);
    Task<ApiResponse<AileUyesiResponseDto>> UpdateAsync(int id, AileUyesiUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
