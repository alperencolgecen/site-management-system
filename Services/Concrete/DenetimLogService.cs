using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Sistem;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Sistem;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class DenetimLogService : IDenetimLogService
{
    protected readonly IGenericRepository<DenetimLog> _repository;
    protected readonly IMapper _mapper;

    public DenetimLogService(IGenericRepository<DenetimLog> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<DenetimLogResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<DenetimLogResponseDto>>(entities);
        return ApiResponse<IEnumerable<DenetimLogResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<DenetimLogResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<DenetimLogResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<DenetimLogResponseDto>.SuccessResult(_mapper.Map<DenetimLogResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<DenetimLogResponseDto>> CreateAsync(DenetimLogCreateDto dto)
    {
        var entity = _mapper.Map<DenetimLog>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<DenetimLogResponseDto>.SuccessResult(_mapper.Map<DenetimLogResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<DenetimLogResponseDto>> UpdateAsync(int id, DenetimLogUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<DenetimLogResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<DenetimLogResponseDto>.SuccessResult(_mapper.Map<DenetimLogResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
