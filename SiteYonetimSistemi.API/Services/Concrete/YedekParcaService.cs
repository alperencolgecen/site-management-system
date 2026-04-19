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
        return new ApiResponse<IEnumerable<YedekParcaResponseDto>>(dtos);
    }

    public async Task<ApiResponse<YedekParcaResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<YedekParcaResponseDto>("Yedek parça bulunamadı", false);
        var dto = _mapper.Map<YedekParcaResponseDto>(entity);
        return new ApiResponse<YedekParcaResponseDto>(dto);
    }

    public async Task<ApiResponse<YedekParcaResponseDto>> CreateAsync(YedekParcaCreateDto dto)
    {
        var entity = _mapper.Map<YedekParca>(dto);
        await _repository.AddAsync(entity);
        await _repository.SaveChangesAsync();
        var responseDto = _mapper.Map<YedekParcaResponseDto>(entity);
        return new ApiResponse<YedekParcaResponseDto>(responseDto, "Yedek parça oluşturuldu", true);
    }

    public async Task<ApiResponse<YedekParcaResponseDto>> UpdateAsync(int id, YedekParcaUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<YedekParcaResponseDto>("Yedek parça bulunamadı", false);
        _mapper.Map(dto, entity);
        await _repository.UpdateAsync(entity);
        await _repository.SaveChangesAsync();
        var responseDto = _mapper.Map<YedekParcaResponseDto>(entity);
        return new ApiResponse<YedekParcaResponseDto>(responseDto, "Yedek parça güncellendi", true);
    }

    public async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<bool>("Yedek parça bulunamadı", false);
        await _repository.DeleteAsync(entity);
        await _repository.SaveChangesAsync();
        return new ApiResponse<bool>(true, "Yedek parça silindi", true);
    }
}
