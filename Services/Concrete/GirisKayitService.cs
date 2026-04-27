using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Guvenlik;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Guvenlik;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class GirisKayitService : IGirisKayitService
{
    protected readonly IGenericRepository<GirisKayit> _repository;
    protected readonly IMapper _mapper;

    public GirisKayitService(IGenericRepository<GirisKayit> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<GirisKayitResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<GirisKayitResponseDto>>(entities);
        return ApiResponse<IEnumerable<GirisKayitResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<GirisKayitResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<GirisKayitResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<GirisKayitResponseDto>.SuccessResult(_mapper.Map<GirisKayitResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<GirisKayitResponseDto>> CreateAsync(GirisKayitCreateDto dto)
    {
        var entity = _mapper.Map<GirisKayit>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<GirisKayitResponseDto>.SuccessResult(_mapper.Map<GirisKayitResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<GirisKayitResponseDto>> UpdateAsync(int id, GirisKayitUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<GirisKayitResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<GirisKayitResponseDto>.SuccessResult(_mapper.Map<GirisKayitResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
