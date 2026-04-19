using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Enerji;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Enerji;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class EnerjiSayacService : IEnerjiSayacService
{
    private readonly IEnerjiSayacRepository _repository;
    private readonly IMapper _mapper;

    public EnerjiSayacService(IEnerjiSayacRepository repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public async Task<ApiResponse<IEnumerable<EnerjiSayacResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<EnerjiSayacResponseDto>>(entities);
        return new ApiResponse<IEnumerable<EnerjiSayacResponseDto>>(dtos);
    }

    public async Task<ApiResponse<EnerjiSayacResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<EnerjiSayacResponseDto>("Enerji sayacı bulunamadı", false);
        var dto = _mapper.Map<EnerjiSayacResponseDto>(entity);
        return new ApiResponse<EnerjiSayacResponseDto>(dto);
    }

    public async Task<ApiResponse<EnerjiSayacResponseDto>> CreateAsync(EnerjiSayacCreateDto dto)
    {
        var entity = _mapper.Map<EnerjiSayac>(dto);
        await _repository.AddAsync(entity);
        await _repository.SaveChangesAsync();
        var responseDto = _mapper.Map<EnerjiSayacResponseDto>(entity);
        return new ApiResponse<EnerjiSayacResponseDto>(responseDto, "Enerji sayacı oluşturuldu", true);
    }

    public async Task<ApiResponse<EnerjiSayacResponseDto>> UpdateAsync(int id, EnerjiSayacUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<EnerjiSayacResponseDto>("Enerji sayacı bulunamadı", false);
        _mapper.Map(dto, entity);
        await _repository.UpdateAsync(entity);
        await _repository.SaveChangesAsync();
        var responseDto = _mapper.Map<EnerjiSayacResponseDto>(entity);
        return new ApiResponse<EnerjiSayacResponseDto>(responseDto, "Enerji sayacı güncellendi", true);
    }

    public async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<bool>("Enerji sayacı bulunamadı", false);
        await _repository.DeleteAsync(entity);
        await _repository.SaveChangesAsync();
        return new ApiResponse<bool>(true, "Enerji sayacı silindi", true);
    }
}
