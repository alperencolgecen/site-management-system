using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Guvenlik;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Guvenlik;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class PersonelService : IPersonelService
{
    protected readonly IGenericRepository<Personel> _repository;
    protected readonly IMapper _mapper;

    public PersonelService(IGenericRepository<Personel> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<PersonelResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<PersonelResponseDto>>(entities);
        return ApiResponse<IEnumerable<PersonelResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<PersonelResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<PersonelResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<PersonelResponseDto>.SuccessResult(_mapper.Map<PersonelResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<PersonelResponseDto>> CreateAsync(PersonelCreateDto dto)
    {
        var entity = _mapper.Map<Personel>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<PersonelResponseDto>.SuccessResult(_mapper.Map<PersonelResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<PersonelResponseDto>> UpdateAsync(int id, PersonelUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<PersonelResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<PersonelResponseDto>.SuccessResult(_mapper.Map<PersonelResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
