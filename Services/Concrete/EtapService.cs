using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.SiteYapisi;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class EtapService : IEtapService
{
    protected readonly IGenericRepository<Etap> _repository;
    protected readonly IMapper _mapper;

    public EtapService(IGenericRepository<Etap> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<EtapResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<EtapResponseDto>>(entities);
        return ApiResponse<IEnumerable<EtapResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<EtapResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<EtapResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<EtapResponseDto>.SuccessResult(_mapper.Map<EtapResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<EtapResponseDto>> CreateAsync(EtapCreateDto dto)
    {
        var entity = _mapper.Map<Etap>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<EtapResponseDto>.SuccessResult(_mapper.Map<EtapResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<EtapResponseDto>> UpdateAsync(int id, EtapUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<EtapResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<EtapResponseDto>.SuccessResult(_mapper.Map<EtapResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
