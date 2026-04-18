using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Muhasebe;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class AidatService : IAidatService
{
    protected readonly IAidatRepository _aidatRepository;
    protected readonly IMapper _mapper;

    public AidatService(IAidatRepository aidatRepository, IMapper mapper)
    {
        _aidatRepository = aidatRepository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<AidatTahakkukResponseDto>>> GetAllAsync()
    {
        var entities = await _aidatRepository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<AidatTahakkukResponseDto>>(entities);
        return ApiResponse<IEnumerable<AidatTahakkukResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<AidatTahakkukResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _aidatRepository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<AidatTahakkukResponseDto>.ErrorResult("Kayıt bulunamadı");
        return ApiResponse<AidatTahakkukResponseDto>.SuccessResult(_mapper.Map<AidatTahakkukResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<AidatTahakkukResponseDto>> CreateAsync(AidatTahakkukCreateDto dto)
    {
        var entity = _mapper.Map<AidatTahakkuk>(dto);
        await _aidatRepository.AddAsync(entity);
        return ApiResponse<AidatTahakkukResponseDto>.SuccessResult(_mapper.Map<AidatTahakkukResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<AidatTahakkukResponseDto>> UpdateAsync(int id, AidatTahakkukUpdateDto dto)
    {
        var entity = await _aidatRepository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<AidatTahakkukResponseDto>.ErrorResult("Kayıt bulunamadı");
        
        _mapper.Map(dto, entity);
        _aidatRepository.Update(entity);
        return ApiResponse<AidatTahakkukResponseDto>.SuccessResult(_mapper.Map<AidatTahakkukResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _aidatRepository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("Kayıt bulunamadı");
        
        _aidatRepository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }

    public async Task<ApiResponse<IEnumerable<AidatTahakkukResponseDto>>> GetGecikmisAidatlarAsync(int siteId)
    {
        var data = await _aidatRepository.GetGecikmisAidatlarAsync(siteId);
        return ApiResponse<IEnumerable<AidatTahakkukResponseDto>>.SuccessResult(_mapper.Map<IEnumerable<AidatTahakkukResponseDto>>(data));
    }

    public async Task<ApiResponse<decimal>> GetToplamBorcAsync(int birimId)
    {
        var data = await _aidatRepository.GetToplamBorcAsync(birimId);
        return ApiResponse<decimal>.SuccessResult(data);
    }

    public async Task<ApiResponse<IEnumerable<AidatTahakkukResponseDto>>> GetByBirimIdAsync(int birimId)
    {
        var entities = await _aidatRepository.FindAsync(a => a.BirimId == birimId);
        return ApiResponse<IEnumerable<AidatTahakkukResponseDto>>.SuccessResult(_mapper.Map<IEnumerable<AidatTahakkukResponseDto>>(entities));
    }
}
