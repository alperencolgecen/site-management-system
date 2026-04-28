using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.KiraciYonetimi;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface ISakinService
{
    Task<ApiResponse<IEnumerable<SakinResponseDto>>> GetAllAsync();
    Task<ApiResponse<SakinResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<SakinResponseDto>> CreateAsync(SakinCreateDto dto);
    Task<ApiResponse<SakinResponseDto>> UpdateAsync(int id, SakinUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
    Task<ApiResponse<IEnumerable<SakinResponseDto>>> GetByBirimIdAsync(int birimId);
}
