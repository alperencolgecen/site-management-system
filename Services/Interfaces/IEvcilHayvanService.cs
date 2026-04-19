using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.KiraciYonetimi;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IEvcilHayvanService
{
    Task<ApiResponse<IEnumerable<EvcilHayvanResponseDto>>> GetAllAsync();
    Task<ApiResponse<EvcilHayvanResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<EvcilHayvanResponseDto>> CreateAsync(EvcilHayvanCreateDto dto);
    Task<ApiResponse<EvcilHayvanResponseDto>> UpdateAsync(int id, EvcilHayvanUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
