using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Guvenlik;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Guvenlik;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class VardiyaService : IVardiyaService
{
    private readonly IVardiyaRepository _repository;
    private readonly IMapper _mapper;

    public VardiyaService(IVardiyaRepository repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public async Task<ApiResponse<IEnumerable<VardiyaResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<VardiyaResponseDto>>(entities);
        return ApiResponse<IEnumerable<VardiyaResponseDto>>.SuccessResult(dtos);
    }

    public async Task<ApiResponse<VardiyaResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<VardiyaResponseDto>.ErrorResult("Vardiya bulunamadı");
        var dto = _mapper.Map<VardiyaResponseDto>(entity);
        return ApiResponse<VardiyaResponseDto>.SuccessResult(dto);
    }

    public async Task<ApiResponse<VardiyaResponseDto>> CreateAsync(VardiyaCreateDto dto)
    {
        var entity = _mapper.Map<Vardiya>(dto);
        await _repository.AddAsync(entity);
        var responseDto = _mapper.Map<VardiyaResponseDto>(entity);
        return ApiResponse<VardiyaResponseDto>.SuccessResult(responseDto, "Vardiya oluşturuldu");
    }

    public async Task<ApiResponse<VardiyaResponseDto>> UpdateAsync(int id, VardiyaUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<VardiyaResponseDto>.ErrorResult("Vardiya bulunamadı");
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        var responseDto = _mapper.Map<VardiyaResponseDto>(entity);
        return ApiResponse<VardiyaResponseDto>.SuccessResult(responseDto, "Vardiya güncellendi");
    }

    public async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<bool>.ErrorResult("Vardiya bulunamadı");
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Vardiya silindi");
    }
}
