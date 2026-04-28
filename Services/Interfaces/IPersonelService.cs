using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Guvenlik;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IPersonelService
{
    Task<ApiResponse<IEnumerable<PersonelResponseDto>>> GetAllAsync();
    Task<ApiResponse<PersonelResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<PersonelResponseDto>> CreateAsync(PersonelCreateDto dto);
    Task<ApiResponse<PersonelResponseDto>> UpdateAsync(int id, PersonelUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
