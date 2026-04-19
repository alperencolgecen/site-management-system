using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Muhasebe;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class OdemeService : IOdemeService
{
    protected readonly IGenericRepository<Odeme> _repository;
    protected readonly IMapper _mapper;

    public OdemeService(IGenericRepository<Odeme> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<OdemeResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<OdemeResponseDto>>(entities);
        return ApiResponse<IEnumerable<OdemeResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<OdemeResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<OdemeResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<OdemeResponseDto>.SuccessResult(_mapper.Map<OdemeResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<OdemeResponseDto>> CreateAsync(OdemeCreateDto dto)
    {
        var entity = _mapper.Map<Odeme>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<OdemeResponseDto>.SuccessResult(_mapper.Map<OdemeResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<OdemeResponseDto>> UpdateAsync(int id, OdemeUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<OdemeResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<OdemeResponseDto>.SuccessResult(_mapper.Map<OdemeResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
