using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.KiraciYonetimi;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class AracService : IAracService
{
    protected readonly IGenericRepository<Arac> _repository;
    protected readonly IMapper _mapper;

    public AracService(IGenericRepository<Arac> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<AracResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<AracResponseDto>>(entities);
        return ApiResponse<IEnumerable<AracResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<AracResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<AracResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<AracResponseDto>.SuccessResult(_mapper.Map<AracResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<AracResponseDto>> CreateAsync(AracCreateDto dto)
    {
        var entity = _mapper.Map<Arac>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<AracResponseDto>.SuccessResult(_mapper.Map<AracResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<AracResponseDto>> UpdateAsync(int id, AracUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<AracResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<AracResponseDto>.SuccessResult(_mapper.Map<AracResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }

    public async Task<ApiResponse<IEnumerable<AracResponseDto>>> GetBySakinIdAsync(int sakinId)
    {
        var entities = await _repository.GetAllAsync();
        var filtered = entities.Where(a => a.SakinId == sakinId);
        var dtos = _mapper.Map<IEnumerable<AracResponseDto>>(filtered);
        return ApiResponse<IEnumerable<AracResponseDto>>.SuccessResult(dtos);
    }
}
