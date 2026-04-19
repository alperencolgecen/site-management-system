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
        return new ApiResponse<IEnumerable<AvukatResponseDto>>(dtos);
    }

    public async Task<ApiResponse<AvukatResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<AvukatResponseDto>("Avukat bulunamadı", false);
        var dto = _mapper.Map<AvukatResponseDto>(entity);
        return new ApiResponse<AvukatResponseDto>(dto);
    }

    public async Task<ApiResponse<AvukatResponseDto>> CreateAsync(AvukatCreateDto dto)
    {
        var entity = _mapper.Map<Avukat>(dto);
        await _repository.AddAsync(entity);
        await _repository.SaveChangesAsync();
        var responseDto = _mapper.Map<AvukatResponseDto>(entity);
        return new ApiResponse<AvukatResponseDto>(responseDto, "Avukat oluşturuldu", true);
    }

    public async Task<ApiResponse<AvukatResponseDto>> UpdateAsync(int id, AvukatUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<AvukatResponseDto>("Avukat bulunamadı", false);
        _mapper.Map(dto, entity);
        await _repository.UpdateAsync(entity);
        await _repository.SaveChangesAsync();
        var responseDto = _mapper.Map<AvukatResponseDto>(entity);
        return new ApiResponse<AvukatResponseDto>(responseDto, "Avukat güncellendi", true);
    }

    public async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<bool>("Avukat bulunamadı", false);
        await _repository.DeleteAsync(entity);
        await _repository.SaveChangesAsync();
        return new ApiResponse<bool>(true, "Avukat silindi", true);
    }
}
