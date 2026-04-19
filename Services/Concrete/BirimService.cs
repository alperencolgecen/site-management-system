using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.SiteYapisi;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class BirimService : IBirimService
{
    protected readonly IGenericRepository<Birim> _repository;
    protected readonly IMapper _mapper;

    public BirimService(IGenericRepository<Birim> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<BirimResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<BirimResponseDto>>(entities);
        return ApiResponse<IEnumerable<BirimResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<BirimResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<BirimResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<BirimResponseDto>.SuccessResult(_mapper.Map<BirimResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<BirimResponseDto>> CreateAsync(BirimCreateDto dto)
    {
        var entity = _mapper.Map<Birim>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<BirimResponseDto>.SuccessResult(_mapper.Map<BirimResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<BirimResponseDto>> UpdateAsync(int id, BirimUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<BirimResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<BirimResponseDto>.SuccessResult(_mapper.Map<BirimResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }

    public async Task<ApiResponse<IEnumerable<BirimResponseDto>>> GetBySiteIdAsync(int siteId)
    {
        var entities = await _repository.GetAllAsync();
        var filtered = entities.Where(b => b.SiteId == siteId);
        var dtos = _mapper.Map<IEnumerable<BirimResponseDto>>(filtered);
        return ApiResponse<IEnumerable<BirimResponseDto>>.SuccessResult(dtos);
    }
}
