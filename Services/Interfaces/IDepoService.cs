using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.SiteYapisi;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IDepoService
{
    Task<ApiResponse<IEnumerable<DepoResponseDto>>> GetAllAsync();
    Task<ApiResponse<DepoResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<DepoResponseDto>> CreateAsync(DepoCreateDto dto);
    Task<ApiResponse<DepoResponseDto>> UpdateAsync(int id, DepoUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
