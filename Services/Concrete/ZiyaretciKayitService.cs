using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Guvenlik;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Guvenlik;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class ZiyaretciKayitService : IZiyaretciKayitService
{
    protected readonly IGenericRepository<ZiyaretciKayit> _repository;
    protected readonly IMapper _mapper;

    public ZiyaretciKayitService(IGenericRepository<ZiyaretciKayit> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<ZiyaretciKayitResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<ZiyaretciKayitResponseDto>>(entities);
        return ApiResponse<IEnumerable<ZiyaretciKayitResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<ZiyaretciKayitResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<ZiyaretciKayitResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<ZiyaretciKayitResponseDto>.SuccessResult(_mapper.Map<ZiyaretciKayitResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<ZiyaretciKayitResponseDto>> CreateAsync(ZiyaretciKayitCreateDto dto)
    {
        var entity = _mapper.Map<ZiyaretciKayit>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<ZiyaretciKayitResponseDto>.SuccessResult(_mapper.Map<ZiyaretciKayitResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<ZiyaretciKayitResponseDto>> UpdateAsync(int id, ZiyaretciKayitUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<ZiyaretciKayitResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<ZiyaretciKayitResponseDto>.SuccessResult(_mapper.Map<ZiyaretciKayitResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
