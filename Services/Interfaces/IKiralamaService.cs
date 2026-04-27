using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.KiraciYonetimi;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IKiralamaService
{
    Task<ApiResponse<IEnumerable<KiralamaResponseDto>>> GetAllAsync();
    Task<ApiResponse<KiralamaResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<KiralamaResponseDto>> CreateAsync(KiralamaCreateDto dto);
    Task<ApiResponse<KiralamaResponseDto>> UpdateAsync(int id, KiralamaUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
    Task<ApiResponse<IEnumerable<KiralamaResponseDto>>> GetBySakinIdAsync(int sakinId);
}
