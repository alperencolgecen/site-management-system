using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.SiteYapisi;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class BlokService : IBlokService
{
    protected readonly IGenericRepository<Blok> _repository;
    protected readonly IMapper _mapper;

    public BlokService(IGenericRepository<Blok> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<BlokResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<BlokResponseDto>>(entities);
        return ApiResponse<IEnumerable<BlokResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<BlokResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<BlokResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<BlokResponseDto>.SuccessResult(_mapper.Map<BlokResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<BlokResponseDto>> CreateAsync(BlokCreateDto dto)
    {
        var entity = _mapper.Map<Blok>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<BlokResponseDto>.SuccessResult(_mapper.Map<BlokResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<BlokResponseDto>> UpdateAsync(int id, BlokUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<BlokResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<BlokResponseDto>.SuccessResult(_mapper.Map<BlokResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }

    public async Task<ApiResponse<IEnumerable<BlokResponseDto>>> GetBySiteIdAsync(int siteId)
    {
        var entities = await _repository.GetAllAsync();
        var filtered = entities.Where(b => b.SiteId == siteId);
        var dtos = _mapper.Map<IEnumerable<BlokResponseDto>>(filtered);
        return ApiResponse<IEnumerable<BlokResponseDto>>.SuccessResult(dtos);
    }
}
