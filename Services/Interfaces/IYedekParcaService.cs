using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.TeknikBakim;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IYedekParcaService
{
    Task<ApiResponse<IEnumerable<YedekParcaResponseDto>>> GetAllAsync();
    Task<ApiResponse<YedekParcaResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<YedekParcaResponseDto>> CreateAsync(YedekParcaCreateDto dto);
    Task<ApiResponse<YedekParcaResponseDto>> UpdateAsync(int id, YedekParcaUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
