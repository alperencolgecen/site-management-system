using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Anket;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IOylamaService
{
    Task<ApiResponse<IEnumerable<OylamaResponseDto>>> GetAllAsync();
    Task<ApiResponse<OylamaResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<OylamaResponseDto>> CreateAsync(OylamaCreateDto dto);
    Task<ApiResponse<OylamaResponseDto>> UpdateAsync(int id, OylamaUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
