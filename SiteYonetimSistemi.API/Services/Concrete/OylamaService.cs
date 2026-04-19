using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Anket;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Anket;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class OylamaService : IOylamaService
{
    private readonly IOylamaRepository _repository;
    private readonly IMapper _mapper;

    public OylamaService(IOylamaRepository repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public async Task<ApiResponse<IEnumerable<OylamaResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<OylamaResponseDto>>(entities);
        return new ApiResponse<IEnumerable<OylamaResponseDto>>(dtos);
    }

    public async Task<ApiResponse<OylamaResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<OylamaResponseDto>("Oylama bulunamadı", false);
        var dto = _mapper.Map<OylamaResponseDto>(entity);
        return new ApiResponse<OylamaResponseDto>(dto);
    }

    public async Task<ApiResponse<OylamaResponseDto>> CreateAsync(OylamaCreateDto dto)
    {
        var entity = _mapper.Map<Oylama>(dto);
        await _repository.AddAsync(entity);
        await _repository.SaveChangesAsync();
        var responseDto = _mapper.Map<OylamaResponseDto>(entity);
        return new ApiResponse<OylamaResponseDto>(responseDto, "Oylama oluşturuldu", true);
    }

    public async Task<ApiResponse<OylamaResponseDto>> UpdateAsync(int id, OylamaUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<OylamaResponseDto>("Oylama bulunamadı", false);
        _mapper.Map(dto, entity);
        await _repository.UpdateAsync(entity);
        await _repository.SaveChangesAsync();
        var responseDto = _mapper.Map<OylamaResponseDto>(entity);
        return new ApiResponse<OylamaResponseDto>(responseDto, "Oylama güncellendi", true);
    }

    public async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<bool>("Oylama bulunamadı", false);
        await _repository.DeleteAsync(entity);
        await _repository.SaveChangesAsync();
        return new ApiResponse<bool>(true, "Oylama silindi", true);
    }
}
