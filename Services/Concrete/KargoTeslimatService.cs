using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Operasyonel;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Operasyonel;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class KargoTeslimatService : IKargoTeslimatService
{
    protected readonly IGenericRepository<KargoTeslimat> _repository;
    protected readonly IMapper _mapper;

    public KargoTeslimatService(IGenericRepository<KargoTeslimat> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<KargoTeslimatResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<KargoTeslimatResponseDto>>(entities);
        return ApiResponse<IEnumerable<KargoTeslimatResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<KargoTeslimatResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<KargoTeslimatResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<KargoTeslimatResponseDto>.SuccessResult(_mapper.Map<KargoTeslimatResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<KargoTeslimatResponseDto>> CreateAsync(KargoTeslimatCreateDto dto)
    {
        var entity = _mapper.Map<KargoTeslimat>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<KargoTeslimatResponseDto>.SuccessResult(_mapper.Map<KargoTeslimatResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<KargoTeslimatResponseDto>> UpdateAsync(int id, KargoTeslimatUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<KargoTeslimatResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<KargoTeslimatResponseDto>.SuccessResult(_mapper.Map<KargoTeslimatResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
