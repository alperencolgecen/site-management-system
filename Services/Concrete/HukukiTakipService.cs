using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Muhasebe;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class HukukiTakipService : IHukukiTakipService
{
    protected readonly IGenericRepository<HukukiTakip> _repository;
    protected readonly IMapper _mapper;

    public HukukiTakipService(IGenericRepository<HukukiTakip> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<HukukiTakipResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<HukukiTakipResponseDto>>(entities);
        return ApiResponse<IEnumerable<HukukiTakipResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<HukukiTakipResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<HukukiTakipResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<HukukiTakipResponseDto>.SuccessResult(_mapper.Map<HukukiTakipResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<HukukiTakipResponseDto>> CreateAsync(HukukiTakipCreateDto dto)
    {
        var entity = _mapper.Map<HukukiTakip>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<HukukiTakipResponseDto>.SuccessResult(_mapper.Map<HukukiTakipResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<HukukiTakipResponseDto>> UpdateAsync(int id, HukukiTakipUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<HukukiTakipResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<HukukiTakipResponseDto>.SuccessResult(_mapper.Map<HukukiTakipResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
