using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Guvenlik;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IIzinTalepService
{
    Task<ApiResponse<IEnumerable<IzinTalepResponseDto>>> GetAllAsync();
    Task<ApiResponse<IzinTalepResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<IzinTalepResponseDto>> CreateAsync(IzinTalepCreateDto dto);
    Task<ApiResponse<IzinTalepResponseDto>> UpdateAsync(int id, IzinTalepUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
