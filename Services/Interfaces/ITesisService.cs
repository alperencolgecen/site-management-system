using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Rezervasyon;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface ITesisService
{
    Task<ApiResponse<IEnumerable<TesisResponseDto>>> GetAllAsync();
    Task<ApiResponse<TesisResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<TesisResponseDto>> CreateAsync(TesisCreateDto dto);
    Task<ApiResponse<TesisResponseDto>> UpdateAsync(int id, TesisUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
