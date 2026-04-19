using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Guvenlik;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IGirisKayitService
{
    Task<ApiResponse<IEnumerable<GirisKayitResponseDto>>> GetAllAsync();
    Task<ApiResponse<GirisKayitResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<GirisKayitResponseDto>> CreateAsync(GirisKayitCreateDto dto);
    Task<ApiResponse<GirisKayitResponseDto>> UpdateAsync(int id, GirisKayitUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
