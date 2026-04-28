using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Guvenlik;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IZiyaretciKayitService
{
    Task<ApiResponse<IEnumerable<ZiyaretciKayitResponseDto>>> GetAllAsync();
    Task<ApiResponse<ZiyaretciKayitResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<ZiyaretciKayitResponseDto>> CreateAsync(ZiyaretciKayitCreateDto dto);
    Task<ApiResponse<ZiyaretciKayitResponseDto>> UpdateAsync(int id, ZiyaretciKayitUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
