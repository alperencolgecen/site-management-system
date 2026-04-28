using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.Anket;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IAnketSoruService
{
    Task<ApiResponse<IEnumerable<AnketSoruResponseDto>>> GetAllAsync();
    Task<ApiResponse<AnketSoruResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<AnketSoruResponseDto>> CreateAsync(AnketSoruCreateDto dto);
    Task<ApiResponse<AnketSoruResponseDto>> UpdateAsync(int id, AnketSoruUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
