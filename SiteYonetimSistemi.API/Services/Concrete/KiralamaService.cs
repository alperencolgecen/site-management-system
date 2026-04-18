using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.KiraciYonetimi;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;
using SiteYonetimSistemi.API.Data;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class KiralamaService : IKiralamaService
{
    protected readonly IGenericRepository<Kiralama> _repository;
    protected readonly AppDbContext _context;
    protected readonly IMapper _mapper;

    public KiralamaService(IGenericRepository<Kiralama> repository, AppDbContext context, IMapper mapper)
    {
        _repository = repository;
        _context = context;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<KiralamaResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<KiralamaResponseDto>>(entities);
        return ApiResponse<IEnumerable<KiralamaResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<KiralamaResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<KiralamaResponseDto>.ErrorResult("Kayıt bulunamadı");
        return ApiResponse<KiralamaResponseDto>.SuccessResult(_mapper.Map<KiralamaResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<KiralamaResponseDto>> CreateAsync(KiralamaCreateDto dto)
    {
        var entity = _mapper.Map<Kiralama>(dto);
        
        // Custom Logic: Aynı birimde aktif kiralama kontrolü
        if (entity.AktifMi)
        {
            var varOlan = await _repository.FirstOrDefaultAsync(k => k.BirimId == entity.BirimId && k.AktifMi);
            if (varOlan != null)
            {
                return ApiResponse<KiralamaResponseDto>.ErrorResult("Bu birimde halihazırda devam eden aktif bir kiralama sözleşmesi (kiracı) mevcuttur.");
            }
        }

        await _repository.AddAsync(entity);
        await _context.SaveChangesAsync();
        return ApiResponse<KiralamaResponseDto>.SuccessResult(_mapper.Map<KiralamaResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<KiralamaResponseDto>> UpdateAsync(int id, KiralamaUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<KiralamaResponseDto>.ErrorResult("Kayıt bulunamadı");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        await _context.SaveChangesAsync();
        return ApiResponse<KiralamaResponseDto>.SuccessResult(_mapper.Map<KiralamaResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("Kayıt bulunamadı");
        
        _repository.Remove(entity);
        await _context.SaveChangesAsync();
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }

    public virtual async Task<ApiResponse<IEnumerable<KiralamaResponseDto>>> GetBySakinIdAsync(int sakinId)
    {
        var entities = await _repository.FindAsync(k => k.KiraciId == sakinId || k.SahipId == sakinId);
        var dtos = _mapper.Map<IEnumerable<KiralamaResponseDto>>(entities);
        return ApiResponse<IEnumerable<KiralamaResponseDto>>.SuccessResult(dtos);
    }
}
