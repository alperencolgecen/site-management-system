using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Rezervasyon;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Rezervasyon;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class TesisService : ITesisService
{
    protected readonly IGenericRepository<Tesis> _repository;
    protected readonly IMapper _mapper;

    public TesisService(IGenericRepository<Tesis> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<TesisResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<TesisResponseDto>>(entities);
        return ApiResponse<IEnumerable<TesisResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<TesisResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<TesisResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<TesisResponseDto>.SuccessResult(_mapper.Map<TesisResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<TesisResponseDto>> CreateAsync(TesisCreateDto dto)
    {
        var entity = _mapper.Map<Tesis>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<TesisResponseDto>.SuccessResult(_mapper.Map<TesisResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<TesisResponseDto>> UpdateAsync(int id, TesisUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<TesisResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<TesisResponseDto>.SuccessResult(_mapper.Map<TesisResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
