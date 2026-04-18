using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.AkilliBina;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IIOTCihazService
{
    Task<ApiResponse<IEnumerable<IOTCihazResponseDto>>> GetAllAsync();
    Task<ApiResponse<IOTCihazResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<IOTCihazResponseDto>> CreateAsync(IOTCihazCreateDto dto);
    Task<ApiResponse<IOTCihazResponseDto>> UpdateAsync(int id, IOTCihazUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
