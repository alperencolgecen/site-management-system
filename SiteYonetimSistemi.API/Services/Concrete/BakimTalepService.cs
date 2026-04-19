using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.TeknikBakim;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.TeknikBakim;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class BakimTalepService : IBakimTalepService
{
    protected readonly IGenericRepository<BakimTalep> _repository;
    protected readonly IMapper _mapper;

    public BakimTalepService(IGenericRepository<BakimTalep> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<BakimTalepResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<BakimTalepResponseDto>>(entities);
        return ApiResponse<IEnumerable<BakimTalepResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<BakimTalepResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<BakimTalepResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<BakimTalepResponseDto>.SuccessResult(_mapper.Map<BakimTalepResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<BakimTalepResponseDto>> CreateAsync(BakimTalepCreateDto dto)
    {
        var entity = _mapper.Map<BakimTalep>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<BakimTalepResponseDto>.SuccessResult(_mapper.Map<BakimTalepResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<BakimTalepResponseDto>> UpdateAsync(int id, BakimTalepUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<BakimTalepResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<BakimTalepResponseDto>.SuccessResult(_mapper.Map<BakimTalepResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
