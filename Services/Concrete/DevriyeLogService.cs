using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Guvenlik;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Guvenlik;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class DevriyeLogService : IDevriyeLogService
{
    protected readonly IGenericRepository<DevriyeLog> _repository;
    protected readonly IMapper _mapper;

    public DevriyeLogService(IGenericRepository<DevriyeLog> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<DevriyeLogResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<DevriyeLogResponseDto>>(entities);
        return ApiResponse<IEnumerable<DevriyeLogResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<DevriyeLogResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<DevriyeLogResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<DevriyeLogResponseDto>.SuccessResult(_mapper.Map<DevriyeLogResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<DevriyeLogResponseDto>> CreateAsync(DevriyeLogCreateDto dto)
    {
        var entity = _mapper.Map<DevriyeLog>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<DevriyeLogResponseDto>.SuccessResult(_mapper.Map<DevriyeLogResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<DevriyeLogResponseDto>> UpdateAsync(int id, DevriyeLogUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<DevriyeLogResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<DevriyeLogResponseDto>.SuccessResult(_mapper.Map<DevriyeLogResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
