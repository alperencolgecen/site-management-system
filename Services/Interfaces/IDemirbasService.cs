using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.TeknikBakim;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface IDemirbasService
{
    Task<ApiResponse<IEnumerable<DemirbasResponseDto>>> GetAllAsync();
    Task<ApiResponse<DemirbasResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<DemirbasResponseDto>> CreateAsync(DemirbasCreateDto dto);
    Task<ApiResponse<DemirbasResponseDto>> UpdateAsync(int id, DemirbasUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
