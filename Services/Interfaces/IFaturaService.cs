using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Muhasebe;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IFaturaService
{
    Task<ApiResponse<IEnumerable<FaturaResponseDto>>> GetAllAsync();
    Task<ApiResponse<FaturaResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<FaturaResponseDto>> CreateAsync(FaturaCreateDto dto);
    Task<ApiResponse<FaturaResponseDto>> UpdateAsync(int id, FaturaUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
