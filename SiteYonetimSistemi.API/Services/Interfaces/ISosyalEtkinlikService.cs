using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Operasyonel;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface ISosyalEtkinlikService
{
    Task<ApiResponse<IEnumerable<SosyalEtkinlikResponseDto>>> GetAllAsync();
    Task<ApiResponse<SosyalEtkinlikResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<SosyalEtkinlikResponseDto>> CreateAsync(SosyalEtkinlikCreateDto dto);
    Task<ApiResponse<SosyalEtkinlikResponseDto>> UpdateAsync(int id, SosyalEtkinlikUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
