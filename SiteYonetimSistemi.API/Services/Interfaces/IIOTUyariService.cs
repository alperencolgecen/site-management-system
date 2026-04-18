using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.AkilliBina;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IIOTUyariService
{
    Task<ApiResponse<IEnumerable<IOTUyariResponseDto>>> GetAllAsync();
    Task<ApiResponse<IOTUyariResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<IOTUyariResponseDto>> CreateAsync(IOTUyariCreateDto dto);
    Task<ApiResponse<IOTUyariResponseDto>> UpdateAsync(int id, IOTUyariUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
