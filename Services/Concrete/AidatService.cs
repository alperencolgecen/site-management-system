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
    protected readonly IGenericRepository<AidatTahakkuk> _repository;
    protected readonly IMapper _mapper;

    public AidatService(IGenericRepository<AidatTahakkuk> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<AidatTahakkukResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<AidatTahakkukResponseDto>>(entities);
        return ApiResponse<IEnumerable<AidatTahakkukResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<AidatTahakkukResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<AidatTahakkukResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<AidatTahakkukResponseDto>.SuccessResult(_mapper.Map<AidatTahakkukResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<AidatTahakkukResponseDto>> CreateAsync(AidatTahakkukCreateDto dto)
    {
        var entity = _mapper.Map<AidatTahakkuk>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<AidatTahakkukResponseDto>.SuccessResult(_mapper.Map<AidatTahakkukResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<AidatTahakkukResponseDto>> UpdateAsync(int id, AidatTahakkukUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<AidatTahakkukResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<AidatTahakkukResponseDto>.SuccessResult(_mapper.Map<AidatTahakkukResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }

    public async Task<ApiResponse<IEnumerable<AidatTahakkukResponseDto>>> GetGecikmisAidatlarAsync(int siteId)
    {
        var entities = await _repository.GetAllAsync();
        var gecikmis = entities.Where(a => a.SiteId == siteId && a.SonOdemeTarihi < DateTime.Now && a.Durum != "odendi");
        var dtos = _mapper.Map<IEnumerable<AidatTahakkukResponseDto>>(gecikmis);
        return ApiResponse<IEnumerable<AidatTahakkukResponseDto>>.SuccessResult(dtos);
    }

    public async Task<ApiResponse<decimal>> GetToplamBorcAsync(int birimId)
    {
        var entities = await _repository.GetAllAsync();
        var toplamBorc = entities.Where(a => a.BirimId == birimId && a.Durum != "odendi").Sum(a => a.Tutar - a.OdenenTutar);
        return ApiResponse<decimal>.SuccessResult(toplamBorc);
    }

    public async Task<ApiResponse<IEnumerable<AidatTahakkukResponseDto>>> GetByBirimIdAsync(int birimId)
    {
        var entities = await _repository.GetAllAsync();
        var filtered = entities.Where(a => a.BirimId == birimId);
        var dtos = _mapper.Map<IEnumerable<AidatTahakkukResponseDto>>(filtered);
        return ApiResponse<IEnumerable<AidatTahakkukResponseDto>>.SuccessResult(dtos);
    }
}
