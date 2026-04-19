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
        return new ApiResponse<IEnumerable<VardiyaResponseDto>>(dtos);
    }

    public async Task<ApiResponse<VardiyaResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<VardiyaResponseDto>("Vardiya bulunamadı", false);
        var dto = _mapper.Map<VardiyaResponseDto>(entity);
        return new ApiResponse<VardiyaResponseDto>(dto);
    }

    public async Task<ApiResponse<VardiyaResponseDto>> CreateAsync(VardiyaCreateDto dto)
    {
        var entity = _mapper.Map<Vardiya>(dto);
        await _repository.AddAsync(entity);
        await _repository.SaveChangesAsync();
        var responseDto = _mapper.Map<VardiyaResponseDto>(entity);
        return new ApiResponse<VardiyaResponseDto>(responseDto, "Vardiya oluşturuldu", true);
    }

    public async Task<ApiResponse<VardiyaResponseDto>> UpdateAsync(int id, VardiyaUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<VardiyaResponseDto>("Vardiya bulunamadı", false);
        _mapper.Map(dto, entity);
        await _repository.UpdateAsync(entity);
        await _repository.SaveChangesAsync();
        var responseDto = _mapper.Map<VardiyaResponseDto>(entity);
        return new ApiResponse<VardiyaResponseDto>(responseDto, "Vardiya güncellendi", true);
    }

    public async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<bool>("Vardiya bulunamadı", false);
        await _repository.DeleteAsync(entity);
        await _repository.SaveChangesAsync();
        return new ApiResponse<bool>(true, "Vardiya silindi", true);
    }
}
