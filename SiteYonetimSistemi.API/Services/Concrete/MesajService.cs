using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Iletisim;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Iletisim;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class MesajService : IMesajService
{
    protected readonly IGenericRepository<Mesaj> _repository;
    protected readonly IMapper _mapper;

    public MesajService(IGenericRepository<Mesaj> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<MesajResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<MesajResponseDto>>(entities);
        return ApiResponse<IEnumerable<MesajResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<MesajResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<MesajResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<MesajResponseDto>.SuccessResult(_mapper.Map<MesajResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<MesajResponseDto>> CreateAsync(MesajCreateDto dto)
    {
        var entity = _mapper.Map<Mesaj>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<MesajResponseDto>.SuccessResult(_mapper.Map<MesajResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<MesajResponseDto>> UpdateAsync(int id, MesajUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<MesajResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<MesajResponseDto>.SuccessResult(_mapper.Map<MesajResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
