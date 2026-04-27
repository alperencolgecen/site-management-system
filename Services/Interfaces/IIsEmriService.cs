using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.TeknikBakim;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IIsEmriService
{
    Task<ApiResponse<IEnumerable<IsEmriResponseDto>>> GetAllAsync();
    Task<ApiResponse<IsEmriResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<IsEmriResponseDto>> CreateAsync(IsEmriCreateDto dto);
    Task<ApiResponse<IsEmriResponseDto>> UpdateAsync(int id, IsEmriUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
