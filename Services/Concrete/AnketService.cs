using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Anket;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Anket;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class AnketService : IAnketService
{
    protected readonly IGenericRepository<AnketModel> _repository;
    protected readonly IMapper _mapper;

    public AnketService(IGenericRepository<AnketModel> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<AnketResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<AnketResponseDto>>(entities);
        return ApiResponse<IEnumerable<AnketResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<AnketResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<AnketResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<AnketResponseDto>.SuccessResult(_mapper.Map<AnketResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<AnketResponseDto>> CreateAsync(AnketCreateDto dto)
    {
        var entity = _mapper.Map<AnketModel>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<AnketResponseDto>.SuccessResult(_mapper.Map<AnketResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<AnketResponseDto>> UpdateAsync(int id, AnketUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<AnketResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<AnketResponseDto>.SuccessResult(_mapper.Map<AnketResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
