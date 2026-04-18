using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Enerji;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IEnerjiSayacService
{
    Task<ApiResponse<IEnumerable<EnerjiSayacResponseDto>>> GetAllAsync();
    Task<ApiResponse<EnerjiSayacResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<EnerjiSayacResponseDto>> CreateAsync(EnerjiSayacCreateDto dto);
    Task<ApiResponse<EnerjiSayacResponseDto>> UpdateAsync(int id, EnerjiSayacUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
