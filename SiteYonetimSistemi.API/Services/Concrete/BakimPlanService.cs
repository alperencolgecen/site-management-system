using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.TeknikBakim;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.TeknikBakim;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class BakimPlanService : IBakimPlanService
{
    protected readonly IGenericRepository<BakimPlan> _repository;
    protected readonly IMapper _mapper;

    public BakimPlanService(IGenericRepository<BakimPlan> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<BakimPlanResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<BakimPlanResponseDto>>(entities);
        return ApiResponse<IEnumerable<BakimPlanResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<BakimPlanResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<BakimPlanResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<BakimPlanResponseDto>.SuccessResult(_mapper.Map<BakimPlanResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<BakimPlanResponseDto>> CreateAsync(BakimPlanCreateDto dto)
    {
        var entity = _mapper.Map<BakimPlan>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<BakimPlanResponseDto>.SuccessResult(_mapper.Map<BakimPlanResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<BakimPlanResponseDto>> UpdateAsync(int id, BakimPlanUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<BakimPlanResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<BakimPlanResponseDto>.SuccessResult(_mapper.Map<BakimPlanResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
