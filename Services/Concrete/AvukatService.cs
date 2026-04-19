using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Muhasebe;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class AvukatService : IAvukatService
{
    private readonly IAvukatRepository _repository;
    private readonly IMapper _mapper;

    public AvukatService(IAvukatRepository repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public async Task<ApiResponse<IEnumerable<AvukatResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<AvukatResponseDto>>(entities);
        return ApiResponse<IEnumerable<AvukatResponseDto>>.SuccessResult(dtos);
    }

    public async Task<ApiResponse<AvukatResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<AvukatResponseDto>.ErrorResult("Avukat bulunamadı");
        var dto = _mapper.Map<AvukatResponseDto>(entity);
        return ApiResponse<AvukatResponseDto>.SuccessResult(dto);
    }

    public async Task<ApiResponse<AvukatResponseDto>> CreateAsync(AvukatCreateDto dto)
    {
        var entity = _mapper.Map<Avukat>(dto);
        await _repository.AddAsync(entity);
        var responseDto = _mapper.Map<AvukatResponseDto>(entity);
        return ApiResponse<AvukatResponseDto>.SuccessResult(responseDto, "Avukat oluşturuldu");
    }

    public async Task<ApiResponse<AvukatResponseDto>> UpdateAsync(int id, AvukatUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<AvukatResponseDto>.ErrorResult("Avukat bulunamadı");
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        var responseDto = _mapper.Map<AvukatResponseDto>(entity);
        return ApiResponse<AvukatResponseDto>.SuccessResult(responseDto, "Avukat güncellendi");
    }

    public async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<bool>.ErrorResult("Avukat bulunamadı");
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Avukat silindi");
    }
}
