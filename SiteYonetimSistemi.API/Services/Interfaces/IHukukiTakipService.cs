using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Muhasebe;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IHukukiTakipService
{
    Task<ApiResponse<IEnumerable<HukukiTakipResponseDto>>> GetAllAsync();
    Task<ApiResponse<HukukiTakipResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<HukukiTakipResponseDto>> CreateAsync(HukukiTakipCreateDto dto);
    Task<ApiResponse<HukukiTakipResponseDto>> UpdateAsync(int id, HukukiTakipUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
