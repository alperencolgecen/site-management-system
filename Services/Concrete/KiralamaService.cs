using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.KiraciYonetimi;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class KiralamaService : IKiralamaService
{
    protected readonly IGenericRepository<Kiralama> _repository;
    protected readonly IMapper _mapper;

    public KiralamaService(IGenericRepository<Kiralama> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<KiralamaResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<KiralamaResponseDto>>(entities);
        return ApiResponse<IEnumerable<KiralamaResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<KiralamaResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<KiralamaResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<KiralamaResponseDto>.SuccessResult(_mapper.Map<KiralamaResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<KiralamaResponseDto>> CreateAsync(KiralamaCreateDto dto)
    {
        var entity = _mapper.Map<Kiralama>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<KiralamaResponseDto>.SuccessResult(_mapper.Map<KiralamaResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<KiralamaResponseDto>> UpdateAsync(int id, KiralamaUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<KiralamaResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<KiralamaResponseDto>.SuccessResult(_mapper.Map<KiralamaResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }

    public async Task<ApiResponse<IEnumerable<KiralamaResponseDto>>> GetBySakinIdAsync(int sakinId)
    {
        var entities = await _repository.GetAllAsync();
        var filtered = entities.Where(k => k.KiraciId == sakinId);
        var dtos = _mapper.Map<IEnumerable<KiralamaResponseDto>>(filtered);
        return ApiResponse<IEnumerable<KiralamaResponseDto>>.SuccessResult(dtos);
    }
}
