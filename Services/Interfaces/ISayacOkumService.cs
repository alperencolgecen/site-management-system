using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Enerji;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface ISayacOkumService
{
    Task<ApiResponse<IEnumerable<SayacOkumResponseDto>>> GetAllAsync();
    Task<ApiResponse<SayacOkumResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<SayacOkumResponseDto>> CreateAsync(SayacOkumCreateDto dto);
    Task<ApiResponse<SayacOkumResponseDto>> UpdateAsync(int id, SayacOkumUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
