using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Anket;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IGenelToplantiService
{
    Task<ApiResponse<IEnumerable<GenelToplantiResponseDto>>> GetAllAsync();
    Task<ApiResponse<GenelToplantiResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<GenelToplantiResponseDto>> CreateAsync(GenelToplantiCreateDto dto);
    Task<ApiResponse<GenelToplantiResponseDto>> UpdateAsync(int id, GenelToplantiUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
