using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.SiteYapisi;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IEtapService
{
    Task<ApiResponse<IEnumerable<EtapResponseDto>>> GetAllAsync();
    Task<ApiResponse<EtapResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<EtapResponseDto>> CreateAsync(EtapCreateDto dto);
    Task<ApiResponse<EtapResponseDto>> UpdateAsync(int id, EtapUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
