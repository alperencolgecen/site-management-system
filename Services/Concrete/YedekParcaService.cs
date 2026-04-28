using AutoMapper;
using SiteYonetimSistemi.API.DTOs.TeknikBakim;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.TeknikBakim;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class YedekParcaService : IYedekParcaService
{
    private readonly IYedekParcaRepository _repository;
    private readonly IMapper _mapper;

    public YedekParcaService(IYedekParcaRepository repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public async Task<ApiResponse<IEnumerable<YedekParcaResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<YedekParcaResponseDto>>(entities);
        return ApiResponse<IEnumerable<YedekParcaResponseDto>>.SuccessResult(dtos);
    }

    public async Task<ApiResponse<YedekParcaResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<YedekParcaResponseDto>.ErrorResult("Yedek parça bulunamadı");
        var dto = _mapper.Map<YedekParcaResponseDto>(entity);
        return ApiResponse<YedekParcaResponseDto>.SuccessResult(dto);
    }

    public async Task<ApiResponse<YedekParcaResponseDto>> CreateAsync(YedekParcaCreateDto dto)
    {
        var entity = _mapper.Map<YedekParca>(dto);
        await _repository.AddAsync(entity);
        var responseDto = _mapper.Map<YedekParcaResponseDto>(entity);
        return ApiResponse<YedekParcaResponseDto>.SuccessResult(responseDto, "Yedek parça oluşturuldu");
    }

    public async Task<ApiResponse<YedekParcaResponseDto>> UpdateAsync(int id, YedekParcaUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<YedekParcaResponseDto>.ErrorResult("Yedek parça bulunamadı");
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        var responseDto = _mapper.Map<YedekParcaResponseDto>(entity);
        return ApiResponse<YedekParcaResponseDto>.SuccessResult(responseDto, "Yedek parça güncellendi");
    }

    public async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<bool>.ErrorResult("Yedek parça bulunamadı");
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Yedek parça silindi");
    }
}
