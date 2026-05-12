using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Operasyonel;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IKargoTeslimatService
{
    Task<ApiResponse<IEnumerable<KargoTeslimatResponseDto>>> GetAllAsync();
    Task<ApiResponse<KargoTeslimatResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<KargoTeslimatResponseDto>> CreateAsync(KargoTeslimatCreateDto dto);
    Task<ApiResponse<KargoTeslimatResponseDto>> UpdateAsync(int id, KargoTeslimatUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
