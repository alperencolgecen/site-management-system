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
        return ApiResponse<IEnumerable<EnerjiSayacResponseDto>>.SuccessResult(dtos);
    }

    public async Task<ApiResponse<EnerjiSayacResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<EnerjiSayacResponseDto>.ErrorResult("Enerji sayacı bulunamadı");
        var dto = _mapper.Map<EnerjiSayacResponseDto>(entity);
        return ApiResponse<EnerjiSayacResponseDto>.SuccessResult(dto);
    }

    public async Task<ApiResponse<EnerjiSayacResponseDto>> CreateAsync(EnerjiSayacCreateDto dto)
    {
        var entity = _mapper.Map<EnerjiSayac>(dto);
        await _repository.AddAsync(entity);
        var responseDto = _mapper.Map<EnerjiSayacResponseDto>(entity);
        return ApiResponse<EnerjiSayacResponseDto>.SuccessResult(responseDto, "Enerji sayacı oluşturuldu");
    }

    public async Task<ApiResponse<EnerjiSayacResponseDto>> UpdateAsync(int id, EnerjiSayacUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<EnerjiSayacResponseDto>.ErrorResult("Enerji sayacı bulunamadı");
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        var responseDto = _mapper.Map<EnerjiSayacResponseDto>(entity);
        return ApiResponse<EnerjiSayacResponseDto>.SuccessResult(responseDto, "Enerji sayacı güncellendi");
    }

    public async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<bool>.ErrorResult("Enerji sayacı bulunamadı");
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Enerji sayacı silindi");
    }
}
