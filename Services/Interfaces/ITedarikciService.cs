using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Muhasebe;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface ITedarikciService
{
    Task<ApiResponse<IEnumerable<TedarikciResponseDto>>> GetAllAsync();
    Task<ApiResponse<TedarikciResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<TedarikciResponseDto>> CreateAsync(TedarikciCreateDto dto);
    Task<ApiResponse<TedarikciResponseDto>> UpdateAsync(int id, TedarikciUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
