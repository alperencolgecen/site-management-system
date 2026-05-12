using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.SiteYapisi;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class OtoparkAlaniService : IOtoparkAlaniService
{
    protected readonly IGenericRepository<OtoparkAlani> _repository;
    protected readonly IMapper _mapper;

    public OtoparkAlaniService(IGenericRepository<OtoparkAlani> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<OtoparkAlaniResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<OtoparkAlaniResponseDto>>(entities);
        return ApiResponse<IEnumerable<OtoparkAlaniResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<OtoparkAlaniResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<OtoparkAlaniResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<OtoparkAlaniResponseDto>.SuccessResult(_mapper.Map<OtoparkAlaniResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<OtoparkAlaniResponseDto>> CreateAsync(OtoparkAlaniCreateDto dto)
    {
        var entity = _mapper.Map<OtoparkAlani>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<OtoparkAlaniResponseDto>.SuccessResult(_mapper.Map<OtoparkAlaniResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<OtoparkAlaniResponseDto>> UpdateAsync(int id, OtoparkAlaniUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<OtoparkAlaniResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<OtoparkAlaniResponseDto>.SuccessResult(_mapper.Map<OtoparkAlaniResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
