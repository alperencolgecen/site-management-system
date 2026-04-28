using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.KiraciYonetimi;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class ErisimKartiService : IErisimKartiService
{
    protected readonly IGenericRepository<ErisimKarti> _repository;
    protected readonly IMapper _mapper;

    public ErisimKartiService(IGenericRepository<ErisimKarti> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<ErisimKartiResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<ErisimKartiResponseDto>>(entities);
        return ApiResponse<IEnumerable<ErisimKartiResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<ErisimKartiResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<ErisimKartiResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<ErisimKartiResponseDto>.SuccessResult(_mapper.Map<ErisimKartiResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<ErisimKartiResponseDto>> CreateAsync(ErisimKartiCreateDto dto)
    {
        var entity = _mapper.Map<ErisimKarti>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<ErisimKartiResponseDto>.SuccessResult(_mapper.Map<ErisimKartiResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<ErisimKartiResponseDto>> UpdateAsync(int id, ErisimKartiUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<ErisimKartiResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<ErisimKartiResponseDto>.SuccessResult(_mapper.Map<ErisimKartiResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
