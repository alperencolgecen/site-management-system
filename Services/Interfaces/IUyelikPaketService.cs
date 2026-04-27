using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Rezervasyon;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IUyelikPaketService
{
    Task<ApiResponse<IEnumerable<UyelikPaketResponseDto>>> GetAllAsync();
    Task<ApiResponse<UyelikPaketResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<UyelikPaketResponseDto>> CreateAsync(UyelikPaketCreateDto dto);
    Task<ApiResponse<UyelikPaketResponseDto>> UpdateAsync(int id, UyelikPaketUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
