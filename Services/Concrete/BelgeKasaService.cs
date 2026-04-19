using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Operasyonel;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Operasyonel;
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
        return ApiResponse<IEnumerable<BelgeKasaResponseDto>>.SuccessResult(dtos);
    }

    public async Task<ApiResponse<BelgeKasaResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<BelgeKasaResponseDto>.ErrorResult("Belge kasası bulunamadı");
        var dto = _mapper.Map<BelgeKasaResponseDto>(entity);
        return ApiResponse<BelgeKasaResponseDto>.SuccessResult(dto);
    }

    public async Task<ApiResponse<BelgeKasaResponseDto>> CreateAsync(BelgeKasaCreateDto dto)
    {
        var entity = _mapper.Map<BelgeKasasi>(dto);
        await _repository.AddAsync(entity);
        var responseDto = _mapper.Map<BelgeKasaResponseDto>(entity);
        return ApiResponse<BelgeKasaResponseDto>.SuccessResult(responseDto, "Belge kasası oluşturuldu");
    }

    public async Task<ApiResponse<BelgeKasaResponseDto>> UpdateAsync(int id, BelgeKasaUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<BelgeKasaResponseDto>.ErrorResult("Belge kasası bulunamadı");
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        var responseDto = _mapper.Map<BelgeKasaResponseDto>(entity);
        return ApiResponse<BelgeKasaResponseDto>.SuccessResult(responseDto, "Belge kasası güncellendi");
    }

    public async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<bool>.ErrorResult("Belge kasası bulunamadı");
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Belge kasası silindi");
    }
}
