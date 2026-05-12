using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Anket;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IAnketService
{
    Task<ApiResponse<IEnumerable<AnketResponseDto>>> GetAllAsync();
    Task<ApiResponse<AnketResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<AnketResponseDto>> CreateAsync(AnketCreateDto dto);
    Task<ApiResponse<AnketResponseDto>> UpdateAsync(int id, AnketUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
