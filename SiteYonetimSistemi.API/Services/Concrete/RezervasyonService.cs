using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Rezervasyon;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Rezervasyon;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;
using SiteYonetimSistemi.API.Data;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class RezervasyonService : IRezervasyonService
{
    protected readonly IRezervasyonRepository _repository;
    protected readonly AppDbContext _context;
    protected readonly IMapper _mapper;

    public RezervasyonService(IRezervasyonRepository repository, AppDbContext context, IMapper mapper)
    {
        _repository = repository;
        _context = context;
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
        if (entity == null) return ApiResponse<RezervasyonResponseDto>.ErrorResult("Kayıt bulunamadı");
        return ApiResponse<RezervasyonResponseDto>.SuccessResult(_mapper.Map<RezervasyonResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<RezervasyonResponseDto>> CreateAsync(RezervasyonCreateDto dto)
    {
        var entity = _mapper.Map<Rezervasyon>(dto);
        
        // Custom Logic: Çakışma Kontrolü
        var musaitMi = await _repository.IsTesisMusaitAsync(entity.TesisId, entity.RezervasyonTarihi, entity.BaslangicSaati, entity.BitisSaati);
        if (!musaitMi)
        {
            return ApiResponse<RezervasyonResponseDto>.ErrorResult("Belirtilen tarih ve saatlerde tesis doludur. Lütfen başka bir zaman seçiniz.");
        }

        await _repository.AddAsync(entity);
        await _context.SaveChangesAsync();
        return ApiResponse<RezervasyonResponseDto>.SuccessResult(_mapper.Map<RezervasyonResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<RezervasyonResponseDto>> UpdateAsync(int id, RezervasyonUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<RezervasyonResponseDto>.ErrorResult("Kayıt bulunamadı");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        await _context.SaveChangesAsync();
        return ApiResponse<RezervasyonResponseDto>.SuccessResult(_mapper.Map<RezervasyonResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("Kayıt bulunamadı");
        
        _repository.Remove(entity);
        await _context.SaveChangesAsync();
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }

    public virtual async Task<ApiResponse<object>> GetMusaitlikAsync(int tesisId, DateTime tarih)
    {
        var rezervasyonlar = await _repository.FindAsync(r => r.TesisId == tesisId && r.RezervasyonTarihi.Date == tarih.Date);
        return ApiResponse<object>.SuccessResult(new { tesisId, tarih, rezervasyonlar });
    }
}
