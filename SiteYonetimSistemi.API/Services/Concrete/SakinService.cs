using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.KiraciYonetimi;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class SakinService : ISakinService
{
    protected readonly IGenericRepository<Sakin> _repository;
    protected readonly IMapper _mapper;

    public SakinService(IGenericRepository<Sakin> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<SakinResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<SakinResponseDto>>(entities);
        return ApiResponse<IEnumerable<SakinResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<SakinResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<SakinResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<SakinResponseDto>.SuccessResult(_mapper.Map<SakinResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<SakinResponseDto>> CreateAsync(SakinCreateDto dto)
    {
        var entity = _mapper.Map<Sakin>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<SakinResponseDto>.SuccessResult(_mapper.Map<SakinResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<SakinResponseDto>> UpdateAsync(int id, SakinUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<SakinResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<SakinResponseDto>.SuccessResult(_mapper.Map<SakinResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }

    public virtual async Task<ApiResponse<IEnumerable<SakinResponseDto>>> GetByBirimIdAsync(int birimId)
    {
        // Sakin-Birim ilişkisi MulkIyesi üzerinden kurulmuştur
        var entities = await _repository.GetAllAsync();
        var filtered = entities.Where(s => s.MulkIyelikleri.Any(m => m.BirimId == birimId));
        var dtos = _mapper.Map<IEnumerable<SakinResponseDto>>(filtered);
        return ApiResponse<IEnumerable<SakinResponseDto>>.SuccessResult(dtos);
    }
}
