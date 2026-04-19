using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.TeknikBakim;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IBakimTalepService
{
    Task<ApiResponse<IEnumerable<BakimTalepResponseDto>>> GetAllAsync();
    Task<ApiResponse<BakimTalepResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<BakimTalepResponseDto>> CreateAsync(BakimTalepCreateDto dto);
    Task<ApiResponse<BakimTalepResponseDto>> UpdateAsync(int id, BakimTalepUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
