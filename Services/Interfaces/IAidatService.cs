using System.Collections.Generic;

using System.Threading.Tasks;

using SiteYonetimSistemi.API.DTOs.Muhasebe;

using SiteYonetimSistemi.API.Models.Base;



namespace SiteYonetimSistemi.API.Services.Interfaces;



public interface IAidatService

{

    Task<ApiResponse<IEnumerable<AidatTahakkukResponseDto>>> GetAllAsync();

    Task<ApiResponse<AidatTahakkukResponseDto>> GetByIdAsync(int id);

    Task<ApiResponse<AidatTahakkukResponseDto>> CreateAsync(AidatTahakkukCreateDto dto);

    Task<ApiResponse<AidatTahakkukResponseDto>> UpdateAsync(int id, AidatTahakkukUpdateDto dto);

    Task<ApiResponse<bool>> DeleteAsync(int id);

    Task<ApiResponse<IEnumerable<AidatTahakkukResponseDto>>> GetGecikmisAidatlarAsync(int siteId);

    Task<ApiResponse<decimal>> GetToplamBorcAsync(int birimId);

    Task<ApiResponse<IEnumerable<AidatTahakkukResponseDto>>> GetByBirimIdAsync(int birimId);

}

