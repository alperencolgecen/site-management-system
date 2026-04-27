using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.SiteYapisi;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IBlokService
{
    Task<ApiResponse<IEnumerable<BlokResponseDto>>> GetAllAsync();
    Task<ApiResponse<BlokResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<BlokResponseDto>> CreateAsync(BlokCreateDto dto);
    Task<ApiResponse<BlokResponseDto>> UpdateAsync(int id, BlokUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
    Task<ApiResponse<IEnumerable<BlokResponseDto>>> GetBySiteIdAsync(int siteId);
}
