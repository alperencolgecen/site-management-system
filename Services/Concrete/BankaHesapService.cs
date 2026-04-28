using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Muhasebe;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class BankaHesapService : IBankaHesapService
{
    protected readonly IGenericRepository<BankaHesap> _repository;
    protected readonly IMapper _mapper;

    public BankaHesapService(IGenericRepository<BankaHesap> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<BankaHesapResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<BankaHesapResponseDto>>(entities);
        return ApiResponse<IEnumerable<BankaHesapResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<BankaHesapResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<BankaHesapResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<BankaHesapResponseDto>.SuccessResult(_mapper.Map<BankaHesapResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<BankaHesapResponseDto>> CreateAsync(BankaHesapCreateDto dto)
    {
        var entity = _mapper.Map<BankaHesap>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<BankaHesapResponseDto>.SuccessResult(_mapper.Map<BankaHesapResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<BankaHesapResponseDto>> UpdateAsync(int id, BankaHesapUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<BankaHesapResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<BankaHesapResponseDto>.SuccessResult(_mapper.Map<BankaHesapResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
