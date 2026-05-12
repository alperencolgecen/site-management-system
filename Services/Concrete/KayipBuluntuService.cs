using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Operasyonel;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Operasyonel;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class KayipBuluntuService : IKayipBuluntuService
{
    protected readonly IGenericRepository<KayipBuluntu> _repository;
    protected readonly IMapper _mapper;

    public KayipBuluntuService(IGenericRepository<KayipBuluntu> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<KayipBuluntuResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<KayipBuluntuResponseDto>>(entities);
        return ApiResponse<IEnumerable<KayipBuluntuResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<KayipBuluntuResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<KayipBuluntuResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<KayipBuluntuResponseDto>.SuccessResult(_mapper.Map<KayipBuluntuResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<KayipBuluntuResponseDto>> CreateAsync(KayipBuluntuCreateDto dto)
    {
        var entity = _mapper.Map<KayipBuluntu>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<KayipBuluntuResponseDto>.SuccessResult(_mapper.Map<KayipBuluntuResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<KayipBuluntuResponseDto>> UpdateAsync(int id, KayipBuluntuUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<KayipBuluntuResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<KayipBuluntuResponseDto>.SuccessResult(_mapper.Map<KayipBuluntuResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
