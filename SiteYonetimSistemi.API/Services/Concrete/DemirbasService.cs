using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.TeknikBakim;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.TeknikBakim;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class DemirbasService : IDemirbasService
{
    protected readonly IGenericRepository<Demirbas> _repository;
    protected readonly IMapper _mapper;

    public DemirbasService(IGenericRepository<Demirbas> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<DemirbasResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<DemirbasResponseDto>>(entities);
        return ApiResponse<IEnumerable<DemirbasResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<DemirbasResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<DemirbasResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<DemirbasResponseDto>.SuccessResult(_mapper.Map<DemirbasResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<DemirbasResponseDto>> CreateAsync(DemirbasCreateDto dto)
    {
        var entity = _mapper.Map<Demirbas>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<DemirbasResponseDto>.SuccessResult(_mapper.Map<DemirbasResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<DemirbasResponseDto>> UpdateAsync(int id, DemirbasUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<DemirbasResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<DemirbasResponseDto>.SuccessResult(_mapper.Map<DemirbasResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
