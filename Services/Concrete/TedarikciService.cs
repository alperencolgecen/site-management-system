using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Muhasebe;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class TedarikciService : ITedarikciService
{
    protected readonly IGenericRepository<Tedarikci> _repository;
    protected readonly IMapper _mapper;

    public TedarikciService(IGenericRepository<Tedarikci> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<TedarikciResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<TedarikciResponseDto>>(entities);
        return ApiResponse<IEnumerable<TedarikciResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<TedarikciResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<TedarikciResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<TedarikciResponseDto>.SuccessResult(_mapper.Map<TedarikciResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<TedarikciResponseDto>> CreateAsync(TedarikciCreateDto dto)
    {
        var entity = _mapper.Map<Tedarikci>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<TedarikciResponseDto>.SuccessResult(_mapper.Map<TedarikciResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<TedarikciResponseDto>> UpdateAsync(int id, TedarikciUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<TedarikciResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<TedarikciResponseDto>.SuccessResult(_mapper.Map<TedarikciResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
