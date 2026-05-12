using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Operasyonel;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Operasyonel;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class SosyalEtkinlikService : ISosyalEtkinlikService
{
    protected readonly IGenericRepository<SosyalEtkinlik> _repository;
    protected readonly IMapper _mapper;

    public SosyalEtkinlikService(IGenericRepository<SosyalEtkinlik> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<SosyalEtkinlikResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<SosyalEtkinlikResponseDto>>(entities);
        return ApiResponse<IEnumerable<SosyalEtkinlikResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<SosyalEtkinlikResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<SosyalEtkinlikResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<SosyalEtkinlikResponseDto>.SuccessResult(_mapper.Map<SosyalEtkinlikResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<SosyalEtkinlikResponseDto>> CreateAsync(SosyalEtkinlikCreateDto dto)
    {
        var entity = _mapper.Map<SosyalEtkinlik>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<SosyalEtkinlikResponseDto>.SuccessResult(_mapper.Map<SosyalEtkinlikResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<SosyalEtkinlikResponseDto>> UpdateAsync(int id, SosyalEtkinlikUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<SosyalEtkinlikResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<SosyalEtkinlikResponseDto>.SuccessResult(_mapper.Map<SosyalEtkinlikResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
