using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.SiteYapisi;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class OrtakAlanService : IOrtakAlanService
{
    protected readonly IGenericRepository<OrtakAlan> _repository;
    protected readonly IMapper _mapper;

    public OrtakAlanService(IGenericRepository<OrtakAlan> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<OrtakAlanResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<OrtakAlanResponseDto>>(entities);
        return ApiResponse<IEnumerable<OrtakAlanResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<OrtakAlanResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<OrtakAlanResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<OrtakAlanResponseDto>.SuccessResult(_mapper.Map<OrtakAlanResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<OrtakAlanResponseDto>> CreateAsync(OrtakAlanCreateDto dto)
    {
        var entity = _mapper.Map<OrtakAlan>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<OrtakAlanResponseDto>.SuccessResult(_mapper.Map<OrtakAlanResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<OrtakAlanResponseDto>> UpdateAsync(int id, OrtakAlanUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<OrtakAlanResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<OrtakAlanResponseDto>.SuccessResult(_mapper.Map<OrtakAlanResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
