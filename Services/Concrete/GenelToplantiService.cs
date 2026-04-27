using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Anket;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Anket;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class GenelToplantiService : IGenelToplantiService
{
    protected readonly IGenericRepository<GenelToplanti> _repository;
    protected readonly IMapper _mapper;

    public GenelToplantiService(IGenericRepository<GenelToplanti> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<GenelToplantiResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<GenelToplantiResponseDto>>(entities);
        return ApiResponse<IEnumerable<GenelToplantiResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<GenelToplantiResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<GenelToplantiResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<GenelToplantiResponseDto>.SuccessResult(_mapper.Map<GenelToplantiResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<GenelToplantiResponseDto>> CreateAsync(GenelToplantiCreateDto dto)
    {
        var entity = _mapper.Map<GenelToplanti>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<GenelToplantiResponseDto>.SuccessResult(_mapper.Map<GenelToplantiResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<GenelToplantiResponseDto>> UpdateAsync(int id, GenelToplantiUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<GenelToplantiResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<GenelToplantiResponseDto>.SuccessResult(_mapper.Map<GenelToplantiResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
