using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Muhasebe;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IBankaHesapService
{
    Task<ApiResponse<IEnumerable<BankaHesapResponseDto>>> GetAllAsync();
    Task<ApiResponse<BankaHesapResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<BankaHesapResponseDto>> CreateAsync(BankaHesapCreateDto dto);
    Task<ApiResponse<BankaHesapResponseDto>> UpdateAsync(int id, BankaHesapUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
