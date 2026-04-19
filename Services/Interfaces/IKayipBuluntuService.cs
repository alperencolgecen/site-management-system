using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Operasyonel;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IKayipBuluntuService
{
    Task<ApiResponse<IEnumerable<KayipBuluntuResponseDto>>> GetAllAsync();
    Task<ApiResponse<KayipBuluntuResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<KayipBuluntuResponseDto>> CreateAsync(KayipBuluntuCreateDto dto);
    Task<ApiResponse<KayipBuluntuResponseDto>> UpdateAsync(int id, KayipBuluntuUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
