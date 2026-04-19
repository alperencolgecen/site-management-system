using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Operasyonel;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Sistem;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class BelgeKasaService : IBelgeKasaService
{
    private readonly IBelgeKasasiRepository _repository;
    private readonly IMapper _mapper;

    public BelgeKasaService(IBelgeKasasiRepository repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public async Task<ApiResponse<IEnumerable<BelgeKasaResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<BelgeKasaResponseDto>>(entities);
        return new ApiResponse<IEnumerable<BelgeKasaResponseDto>>(dtos);
    }

    public async Task<ApiResponse<BelgeKasaResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<BelgeKasaResponseDto>("Belge kasası bulunamadı", false);
        var dto = _mapper.Map<BelgeKasaResponseDto>(entity);
        return new ApiResponse<BelgeKasaResponseDto>(dto);
    }

    public async Task<ApiResponse<BelgeKasaResponseDto>> CreateAsync(BelgeKasaCreateDto dto)
    {
        var entity = _mapper.Map<BelgeKasasi>(dto);
        await _repository.AddAsync(entity);
        await _repository.SaveChangesAsync();
        var responseDto = _mapper.Map<BelgeKasaResponseDto>(entity);
        return new ApiResponse<BelgeKasaResponseDto>(responseDto, "Belge kasası oluşturuldu", true);
    }

    public async Task<ApiResponse<BelgeKasaResponseDto>> UpdateAsync(int id, BelgeKasaUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<BelgeKasaResponseDto>("Belge kasası bulunamadı", false);
        _mapper.Map(dto, entity);
        await _repository.UpdateAsync(entity);
        await _repository.SaveChangesAsync();
        var responseDto = _mapper.Map<BelgeKasaResponseDto>(entity);
        return new ApiResponse<BelgeKasaResponseDto>(responseDto, "Belge kasası güncellendi", true);
    }

    public async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<bool>("Belge kasası bulunamadı", false);
        await _repository.DeleteAsync(entity);
        await _repository.SaveChangesAsync();
        return new ApiResponse<bool>(true, "Belge kasası silindi", true);
    }
}
