using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Iletisim;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IDuyuruService
{
    Task<ApiResponse<IEnumerable<DuyuruResponseDto>>> GetAllAsync();
    Task<ApiResponse<DuyuruResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<DuyuruResponseDto>> CreateAsync(DuyuruCreateDto dto);
    Task<ApiResponse<DuyuruResponseDto>> UpdateAsync(int id, DuyuruUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
    Task<ApiResponse<bool>> MarkAsReadAsync(int id, int kullaniciId);
}
