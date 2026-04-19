using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Sistem;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface ISistemAyarService
{
    Task<ApiResponse<IEnumerable<SistemAyarResponseDto>>> GetAllAsync();
    Task<ApiResponse<SistemAyarResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<SistemAyarResponseDto>> CreateAsync(SistemAyarCreateDto dto);
    Task<ApiResponse<SistemAyarResponseDto>> UpdateAsync(int id, SistemAyarUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
