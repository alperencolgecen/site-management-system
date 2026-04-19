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
        return ApiResponse<IEnumerable<OylamaResponseDto>>.SuccessResult(dtos);
    }

    public async Task<ApiResponse<OylamaResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<OylamaResponseDto>.ErrorResult("Oylama bulunamadı");
        var dto = _mapper.Map<OylamaResponseDto>(entity);
        return ApiResponse<OylamaResponseDto>.SuccessResult(dto);
    }

    public async Task<ApiResponse<OylamaResponseDto>> CreateAsync(OylamaCreateDto dto)
    {
        var entity = _mapper.Map<Oylama>(dto);
        await _repository.AddAsync(entity);
        var responseDto = _mapper.Map<OylamaResponseDto>(entity);
        return ApiResponse<OylamaResponseDto>.SuccessResult(responseDto, "Oylama oluşturuldu");
    }

    public async Task<ApiResponse<OylamaResponseDto>> UpdateAsync(int id, OylamaUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<OylamaResponseDto>.ErrorResult("Oylama bulunamadı");
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        var responseDto = _mapper.Map<OylamaResponseDto>(entity);
        return ApiResponse<OylamaResponseDto>.SuccessResult(responseDto, "Oylama güncellendi");
    }

    public async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<bool>.ErrorResult("Oylama bulunamadı");
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Oylama silindi");
    }
}
