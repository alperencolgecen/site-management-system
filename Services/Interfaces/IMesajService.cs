using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Iletisim;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IMesajService
{
    Task<ApiResponse<IEnumerable<MesajResponseDto>>> GetAllAsync();
    Task<ApiResponse<MesajResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<MesajResponseDto>> CreateAsync(MesajCreateDto dto);
    Task<ApiResponse<MesajResponseDto>> UpdateAsync(int id, MesajUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
