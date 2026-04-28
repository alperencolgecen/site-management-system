using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.KiraciYonetimi;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class MulkIyesiService : IMulkIyesiService
{
    protected readonly IGenericRepository<MulkIyesi> _repository;
    protected readonly IMapper _mapper;

    public MulkIyesiService(IGenericRepository<MulkIyesi> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<MulkIyesiResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<MulkIyesiResponseDto>>(entities);
        return ApiResponse<IEnumerable<MulkIyesiResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<MulkIyesiResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<MulkIyesiResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<MulkIyesiResponseDto>.SuccessResult(_mapper.Map<MulkIyesiResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<MulkIyesiResponseDto>> CreateAsync(MulkIyesiCreateDto dto)
    {
        var entity = _mapper.Map<MulkIyesi>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<MulkIyesiResponseDto>.SuccessResult(_mapper.Map<MulkIyesiResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<MulkIyesiResponseDto>> UpdateAsync(int id, MulkIyesiUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<MulkIyesiResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<MulkIyesiResponseDto>.SuccessResult(_mapper.Map<MulkIyesiResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
