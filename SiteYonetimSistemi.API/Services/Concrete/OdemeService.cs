using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Muhasebe;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;
using SiteYonetimSistemi.API.Data;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class OdemeService : IOdemeService
{
    protected readonly IGenericRepository<Odeme> _repository;
    protected readonly IAidatRepository _aidatRepository;
    protected readonly IGenericRepository<BankaHesap> _bankaHesapRepository;
    protected readonly IGenericRepository<KasaSandik> _kasaSandikRepository;
    protected readonly AppDbContext _context; // For advanced logic if needed
    protected readonly IMapper _mapper;

    public OdemeService(IGenericRepository<Odeme> repository, 
                        IAidatRepository aidatRepository,
                        IGenericRepository<BankaHesap> bankaHesapRepository,
                        IGenericRepository<KasaSandik> kasaSandikRepository,
                        AppDbContext context,
                        IMapper mapper)
    {
        _repository = repository;
        _aidatRepository = aidatRepository;
        _bankaHesapRepository = bankaHesapRepository;
        _kasaSandikRepository = kasaSandikRepository;
        _context = context;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<OdemeResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<OdemeResponseDto>>(entities);
        return ApiResponse<IEnumerable<OdemeResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<OdemeResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<OdemeResponseDto>.ErrorResult("Kayıt bulunamadı");
        return ApiResponse<OdemeResponseDto>.SuccessResult(_mapper.Map<OdemeResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<OdemeResponseDto>> CreateAsync(OdemeCreateDto dto)
    {
        var entity = _mapper.Map<Odeme>(dto);
        
        // Custom Logic 1: Update AidatTahakkuk Durum to "odendi"
        if (entity.TahakkukId.HasValue)
        {
            var tahakkuk = await _aidatRepository.GetByIdAsync(entity.TahakkukId.Value);
            if (tahakkuk != null)
            {
                tahakkuk.OdenenTutar += entity.Tutar;
                if (tahakkuk.OdenenTutar >= tahakkuk.Tutar)
                {
                    tahakkuk.Durum = "odendi";
                }
                _aidatRepository.Update(tahakkuk);
            }
        }

        // Custom Logic 2: Update BankaHesabi veya KasaSandigi bakiye
        if (entity.BankaHesapId.HasValue)
        {
            var banka = await _bankaHesapRepository.GetByIdAsync(entity.BankaHesapId.Value);
            if (banka != null)
            {
                banka.MevcutBakiye += entity.Tutar;
                _bankaHesapRepository.Update(banka);
            }
        }
        else if (entity.KasaSandikId.HasValue)
        {
            var kasa = await _kasaSandikRepository.GetByIdAsync(entity.KasaSandikId.Value);
            if (kasa != null)
            {
                kasa.MevcutBakiye += entity.Tutar;
                _kasaSandikRepository.Update(kasa);
            }
        }

        await _repository.AddAsync(entity);
        await _context.SaveChangesAsync(); // Commit transaction
        
        return ApiResponse<OdemeResponseDto>.SuccessResult(_mapper.Map<OdemeResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<OdemeResponseDto>> UpdateAsync(int id, OdemeUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<OdemeResponseDto>.ErrorResult("Kayıt bulunamadı");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        await _context.SaveChangesAsync();
        return ApiResponse<OdemeResponseDto>.SuccessResult(_mapper.Map<OdemeResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("Kayıt bulunamadı");
        
        _repository.Remove(entity);
        await _context.SaveChangesAsync();
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
