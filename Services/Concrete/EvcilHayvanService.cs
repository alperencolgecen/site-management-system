using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.KiraciYonetimi;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class EvcilHayvanService : IEvcilHayvanService
{
    protected readonly IGenericRepository<EvcilHayvan> _repository;
    protected readonly IMapper _mapper;

    public EvcilHayvanService(IGenericRepository<EvcilHayvan> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<EvcilHayvanResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<EvcilHayvanResponseDto>>(entities);
        return ApiResponse<IEnumerable<EvcilHayvanResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<EvcilHayvanResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<EvcilHayvanResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<EvcilHayvanResponseDto>.SuccessResult(_mapper.Map<EvcilHayvanResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<EvcilHayvanResponseDto>> CreateAsync(EvcilHayvanCreateDto dto)
    {
        var entity = _mapper.Map<EvcilHayvan>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<EvcilHayvanResponseDto>.SuccessResult(_mapper.Map<EvcilHayvanResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<EvcilHayvanResponseDto>> UpdateAsync(int id, EvcilHayvanUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<EvcilHayvanResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<EvcilHayvanResponseDto>.SuccessResult(_mapper.Map<EvcilHayvanResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
