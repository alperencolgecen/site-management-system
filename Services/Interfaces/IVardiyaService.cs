using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Guvenlik;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IVardiyaService
{
    Task<ApiResponse<IEnumerable<VardiyaResponseDto>>> GetAllAsync();
    Task<ApiResponse<VardiyaResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<VardiyaResponseDto>> CreateAsync(VardiyaCreateDto dto);
    Task<ApiResponse<VardiyaResponseDto>> UpdateAsync(int id, VardiyaUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
