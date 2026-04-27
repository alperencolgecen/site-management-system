using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.TeknikBakim;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.TeknikBakim;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class IsEmriService : IIsEmriService
{
    protected readonly IGenericRepository<IsEmri> _repository;
    protected readonly IMapper _mapper;

    public IsEmriService(IGenericRepository<IsEmri> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<IsEmriResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<IsEmriResponseDto>>(entities);
        return ApiResponse<IEnumerable<IsEmriResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<IsEmriResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<IsEmriResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<IsEmriResponseDto>.SuccessResult(_mapper.Map<IsEmriResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<IsEmriResponseDto>> CreateAsync(IsEmriCreateDto dto)
    {
        var entity = _mapper.Map<IsEmri>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<IsEmriResponseDto>.SuccessResult(_mapper.Map<IsEmriResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<IsEmriResponseDto>> UpdateAsync(int id, IsEmriUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<IsEmriResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<IsEmriResponseDto>.SuccessResult(_mapper.Map<IsEmriResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
