using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.SiteYapisi;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class DepoService : IDepoService
{
    protected readonly IGenericRepository<Depo> _repository;
    protected readonly IMapper _mapper;

    public DepoService(IGenericRepository<Depo> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<DepoResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<DepoResponseDto>>(entities);
        return ApiResponse<IEnumerable<DepoResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<DepoResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<DepoResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<DepoResponseDto>.SuccessResult(_mapper.Map<DepoResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<DepoResponseDto>> CreateAsync(DepoCreateDto dto)
    {
        var entity = _mapper.Map<Depo>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<DepoResponseDto>.SuccessResult(_mapper.Map<DepoResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<DepoResponseDto>> UpdateAsync(int id, DepoUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<DepoResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<DepoResponseDto>.SuccessResult(_mapper.Map<DepoResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
