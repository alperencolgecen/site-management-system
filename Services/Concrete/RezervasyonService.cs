using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Rezervasyon;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Rezervasyon;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class RezervasyonService : IRezervasyonService
{
    protected readonly IGenericRepository<Rezervasyon> _repository;
    protected readonly IMapper _mapper;

    public RezervasyonService(IGenericRepository<Rezervasyon> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<RezervasyonResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<RezervasyonResponseDto>>(entities);
        return ApiResponse<IEnumerable<RezervasyonResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<RezervasyonResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<RezervasyonResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<RezervasyonResponseDto>.SuccessResult(_mapper.Map<RezervasyonResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<RezervasyonResponseDto>> CreateAsync(RezervasyonCreateDto dto)
    {
        var entity = _mapper.Map<Rezervasyon>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<RezervasyonResponseDto>.SuccessResult(_mapper.Map<RezervasyonResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<RezervasyonResponseDto>> UpdateAsync(int id, RezervasyonUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<RezervasyonResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<RezervasyonResponseDto>.SuccessResult(_mapper.Map<RezervasyonResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }

    public async Task<ApiResponse<bool>> GetMusaitlikAsync(int tesisId, DateTime tarih, TimeSpan baslangicSaati, TimeSpan bitisSaati)
    {
        var entities = await _repository.GetAllAsync();
        var existingRezervasyon = entities.Where(r => r.TesisId == tesisId && 
            r.RezervasyonTarihi.Date == tarih.Date &&
            ((r.BaslangicSaati <= baslangicSaati && r.BitisSaati > baslangicSaati) ||
             (r.BaslangicSaati < bitisSaati && r.BitisSaati >= bitisSaati) ||
             (r.BaslangicSaati >= baslangicSaati && r.BitisSaati <= bitisSaati)));
        
        if (existingRezervasyon.Any())
            return ApiResponse<bool>.ErrorResult("Seçilen saatlerde rezervasyon mevcut");
        
        return ApiResponse<bool>.SuccessResult(true, "Tesis müsait");
    }
}
