using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Rezervasyon;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Rezervasyon;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class UyelikPaketService : IUyelikPaketService
{
    protected readonly IGenericRepository<UyelikPaket> _repository;
    protected readonly IMapper _mapper;

    public UyelikPaketService(IGenericRepository<UyelikPaket> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<UyelikPaketResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<UyelikPaketResponseDto>>(entities);
        return ApiResponse<IEnumerable<UyelikPaketResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<UyelikPaketResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<UyelikPaketResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<UyelikPaketResponseDto>.SuccessResult(_mapper.Map<UyelikPaketResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<UyelikPaketResponseDto>> CreateAsync(UyelikPaketCreateDto dto)
    {
        var entity = _mapper.Map<UyelikPaket>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<UyelikPaketResponseDto>.SuccessResult(_mapper.Map<UyelikPaketResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<UyelikPaketResponseDto>> UpdateAsync(int id, UyelikPaketUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<UyelikPaketResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<UyelikPaketResponseDto>.SuccessResult(_mapper.Map<UyelikPaketResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
