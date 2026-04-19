using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Muhasebe;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class FaturaService : IFaturaService
{
    protected readonly IGenericRepository<Fatura> _repository;
    protected readonly IMapper _mapper;

    public FaturaService(IGenericRepository<Fatura> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<FaturaResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<FaturaResponseDto>>(entities);
        return ApiResponse<IEnumerable<FaturaResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<FaturaResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<FaturaResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<FaturaResponseDto>.SuccessResult(_mapper.Map<FaturaResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<FaturaResponseDto>> CreateAsync(FaturaCreateDto dto)
    {
        var entity = _mapper.Map<Fatura>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<FaturaResponseDto>.SuccessResult(_mapper.Map<FaturaResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<FaturaResponseDto>> UpdateAsync(int id, FaturaUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<FaturaResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<FaturaResponseDto>.SuccessResult(_mapper.Map<FaturaResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
