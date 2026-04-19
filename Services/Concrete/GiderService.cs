using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Muhasebe;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class GiderService : IGiderService
{
    protected readonly IGenericRepository<Gider> _repository;
    protected readonly IMapper _mapper;

    public GiderService(IGenericRepository<Gider> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<GiderResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<GiderResponseDto>>(entities);
        return ApiResponse<IEnumerable<GiderResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<GiderResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<GiderResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<GiderResponseDto>.SuccessResult(_mapper.Map<GiderResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<GiderResponseDto>> CreateAsync(GiderCreateDto dto)
    {
        var entity = _mapper.Map<Gider>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<GiderResponseDto>.SuccessResult(_mapper.Map<GiderResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<GiderResponseDto>> UpdateAsync(int id, GiderUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<GiderResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<GiderResponseDto>.SuccessResult(_mapper.Map<GiderResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
