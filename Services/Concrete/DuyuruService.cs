using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Iletisim;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Iletisim;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class DuyuruService : IDuyuruService
{
    protected readonly IGenericRepository<Duyuru> _repository;
    protected readonly IMapper _mapper;

    public DuyuruService(IGenericRepository<Duyuru> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<DuyuruResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<DuyuruResponseDto>>(entities);
        return ApiResponse<IEnumerable<DuyuruResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<DuyuruResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<DuyuruResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<DuyuruResponseDto>.SuccessResult(_mapper.Map<DuyuruResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<DuyuruResponseDto>> CreateAsync(DuyuruCreateDto dto)
    {
        var entity = _mapper.Map<Duyuru>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<DuyuruResponseDto>.SuccessResult(_mapper.Map<DuyuruResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<DuyuruResponseDto>> UpdateAsync(int id, DuyuruUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<DuyuruResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<DuyuruResponseDto>.SuccessResult(_mapper.Map<DuyuruResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }

    public async Task<ApiResponse<bool>> MarkAsReadAsync(int id, int kullaniciId)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("Duyuru bulunamadı");
        
        // Mark as read logic here (could be implemented with a separate read tracking entity)
        return ApiResponse<bool>.SuccessResult(true, "Duyuru okundu olarak işaretlendi");
    }
}
