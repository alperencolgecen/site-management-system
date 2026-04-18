using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Sistem;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Sistem;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class SistemAyarService : ISistemAyarService
{
    protected readonly IGenericRepository<SistemAyar> _repository;
    protected readonly IMapper _mapper;

    public SistemAyarService(IGenericRepository<SistemAyar> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<SistemAyarResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<SistemAyarResponseDto>>(entities);
        return ApiResponse<IEnumerable<SistemAyarResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<SistemAyarResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<SistemAyarResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<SistemAyarResponseDto>.SuccessResult(_mapper.Map<SistemAyarResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<SistemAyarResponseDto>> CreateAsync(SistemAyarCreateDto dto)
    {
        var entity = _mapper.Map<SistemAyar>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<SistemAyarResponseDto>.SuccessResult(_mapper.Map<SistemAyarResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<SistemAyarResponseDto>> UpdateAsync(int id, SistemAyarUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<SistemAyarResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<SistemAyarResponseDto>.SuccessResult(_mapper.Map<SistemAyarResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
