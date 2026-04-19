using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.SiteYapisi;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class SiteService : ISiteService
{
    protected readonly IGenericRepository<Site> _repository;
    protected readonly IMapper _mapper;

    public SiteService(IGenericRepository<Site> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<SiteResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<SiteResponseDto>>(entities);
        return ApiResponse<IEnumerable<SiteResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<SiteResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<SiteResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<SiteResponseDto>.SuccessResult(_mapper.Map<SiteResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<SiteResponseDto>> CreateAsync(SiteCreateDto dto)
    {
        var entity = _mapper.Map<Site>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<SiteResponseDto>.SuccessResult(_mapper.Map<SiteResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<SiteResponseDto>> UpdateAsync(int id, SiteUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<SiteResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<SiteResponseDto>.SuccessResult(_mapper.Map<SiteResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
