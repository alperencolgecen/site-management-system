using AutoMapper;
using SiteYonetimSistemi.API.DTOs.TeknikBakim;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.TeknikBakim;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class SarfMalzemeService : ISarfMalzemeService
{
    private readonly ISarfMalzemeRepository _repository;
    private readonly IMapper _mapper;

    public SarfMalzemeService(ISarfMalzemeRepository repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public async Task<ApiResponse<IEnumerable<SarfMalzemeResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<SarfMalzemeResponseDto>>(entities);
        return new ApiResponse<IEnumerable<SarfMalzemeResponseDto>>(dtos);
    }

    public async Task<ApiResponse<SarfMalzemeResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<SarfMalzemeResponseDto>("Sarf malzeme bulunamadı", false);
        var dto = _mapper.Map<SarfMalzemeResponseDto>(entity);
        return new ApiResponse<SarfMalzemeResponseDto>(dto);
    }

    public async Task<ApiResponse<SarfMalzemeResponseDto>> CreateAsync(SarfMalzemeCreateDto dto)
    {
        var entity = _mapper.Map<SarfMalzeme>(dto);
        await _repository.AddAsync(entity);
        await _repository.SaveChangesAsync();
        var responseDto = _mapper.Map<SarfMalzemeResponseDto>(entity);
        return new ApiResponse<SarfMalzemeResponseDto>(responseDto, "Sarf malzeme oluşturuldu", true);
    }

    public async Task<ApiResponse<SarfMalzemeResponseDto>> UpdateAsync(int id, SarfMalzemeUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<SarfMalzemeResponseDto>("Sarf malzeme bulunamadı", false);
        _mapper.Map(dto, entity);
        await _repository.UpdateAsync(entity);
        await _repository.SaveChangesAsync();
        var responseDto = _mapper.Map<SarfMalzemeResponseDto>(entity);
        return new ApiResponse<SarfMalzemeResponseDto>(responseDto, "Sarf malzeme güncellendi", true);
    }

    public async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<bool>("Sarf malzeme bulunamadı", false);
        await _repository.DeleteAsync(entity);
        await _repository.SaveChangesAsync();
        return new ApiResponse<bool>(true, "Sarf malzeme silindi", true);
    }
}
