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
        return ApiResponse<IEnumerable<SarfMalzemeResponseDto>>.SuccessResult(dtos);
    }

    public async Task<ApiResponse<SarfMalzemeResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<SarfMalzemeResponseDto>.ErrorResult("Sarf malzeme bulunamadı");
        var dto = _mapper.Map<SarfMalzemeResponseDto>(entity);
        return ApiResponse<SarfMalzemeResponseDto>.SuccessResult(dto);
    }

    public async Task<ApiResponse<SarfMalzemeResponseDto>> CreateAsync(SarfMalzemeCreateDto dto)
    {
        var entity = _mapper.Map<SarfMalzeme>(dto);
        await _repository.AddAsync(entity);
        var responseDto = _mapper.Map<SarfMalzemeResponseDto>(entity);
        return ApiResponse<SarfMalzemeResponseDto>.SuccessResult(responseDto, "Sarf malzeme oluşturuldu");
    }

    public async Task<ApiResponse<SarfMalzemeResponseDto>> UpdateAsync(int id, SarfMalzemeUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<SarfMalzemeResponseDto>.ErrorResult("Sarf malzeme bulunamadı");
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        var responseDto = _mapper.Map<SarfMalzemeResponseDto>(entity);
        return ApiResponse<SarfMalzemeResponseDto>.SuccessResult(responseDto, "Sarf malzeme güncellendi");
    }

    public async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<bool>.ErrorResult("Sarf malzeme bulunamadı");
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Sarf malzeme silindi");
    }
}
