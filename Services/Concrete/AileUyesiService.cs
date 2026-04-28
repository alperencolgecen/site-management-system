using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.KiraciYonetimi;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class AileUyesiService : IAileUyesiService
{
    protected readonly IGenericRepository<AileUyesi> _repository;
    protected readonly IMapper _mapper;

    public AileUyesiService(IGenericRepository<AileUyesi> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<AileUyesiResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<AileUyesiResponseDto>>(entities);
        return ApiResponse<IEnumerable<AileUyesiResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<AileUyesiResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<AileUyesiResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<AileUyesiResponseDto>.SuccessResult(_mapper.Map<AileUyesiResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<AileUyesiResponseDto>> CreateAsync(AileUyesiCreateDto dto)
    {
        var entity = _mapper.Map<AileUyesi>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<AileUyesiResponseDto>.SuccessResult(_mapper.Map<AileUyesiResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<AileUyesiResponseDto>> UpdateAsync(int id, AileUyesiUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<AileUyesiResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<AileUyesiResponseDto>.SuccessResult(_mapper.Map<AileUyesiResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
