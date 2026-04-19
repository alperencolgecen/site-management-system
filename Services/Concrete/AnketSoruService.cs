using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Anket;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Anket;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class AnketSoruService : IAnketSoruService
{
    protected readonly IGenericRepository<AnketSoru> _repository;
    protected readonly IMapper _mapper;

    public AnketSoruService(IGenericRepository<AnketSoru> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<AnketSoruResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<AnketSoruResponseDto>>(entities);
        return ApiResponse<IEnumerable<AnketSoruResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<AnketSoruResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<AnketSoruResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<AnketSoruResponseDto>.SuccessResult(_mapper.Map<AnketSoruResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<AnketSoruResponseDto>> CreateAsync(AnketSoruCreateDto dto)
    {
        var entity = _mapper.Map<AnketSoru>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<AnketSoruResponseDto>.SuccessResult(_mapper.Map<AnketSoruResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<AnketSoruResponseDto>> UpdateAsync(int id, AnketSoruUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<AnketSoruResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<AnketSoruResponseDto>.SuccessResult(_mapper.Map<AnketSoruResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
