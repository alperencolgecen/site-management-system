using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.KiraciYonetimi;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IMulkIyesiService
{
    Task<ApiResponse<IEnumerable<MulkIyesiResponseDto>>> GetAllAsync();
    Task<ApiResponse<MulkIyesiResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<MulkIyesiResponseDto>> CreateAsync(MulkIyesiCreateDto dto);
    Task<ApiResponse<MulkIyesiResponseDto>> UpdateAsync(int id, MulkIyesiUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
