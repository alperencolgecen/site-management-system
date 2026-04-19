using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Guvenlik;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Guvenlik;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class IzinTalepService : IIzinTalepService
{
    private readonly IIzinTalepRepository _repository;
    private readonly IMapper _mapper;

    public IzinTalepService(IIzinTalepRepository repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public async Task<ApiResponse<IEnumerable<IzinTalepResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<IzinTalepResponseDto>>(entities);
        return new ApiResponse<IEnumerable<IzinTalepResponseDto>>(dtos);
    }

    public async Task<ApiResponse<IzinTalepResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<IzinTalepResponseDto>("İzin talebi bulunamadı", false);
        var dto = _mapper.Map<IzinTalepResponseDto>(entity);
        return new ApiResponse<IzinTalepResponseDto>(dto);
    }

    public async Task<ApiResponse<IzinTalepResponseDto>> CreateAsync(IzinTalepCreateDto dto)
    {
        var entity = _mapper.Map<IzinTalep>(dto);
        await _repository.AddAsync(entity);
        await _repository.SaveChangesAsync();
        var responseDto = _mapper.Map<IzinTalepResponseDto>(entity);
        return new ApiResponse<IzinTalepResponseDto>(responseDto, "İzin talebi oluşturuldu", true);
    }

    public async Task<ApiResponse<IzinTalepResponseDto>> UpdateAsync(int id, IzinTalepUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<IzinTalepResponseDto>("İzin talebi bulunamadı", false);
        _mapper.Map(dto, entity);
        await _repository.UpdateAsync(entity);
        await _repository.SaveChangesAsync();
        var responseDto = _mapper.Map<IzinTalepResponseDto>(entity);
        return new ApiResponse<IzinTalepResponseDto>(responseDto, "İzin talebi güncellendi", true);
    }

    public async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<bool>("İzin talebi bulunamadı", false);
        await _repository.DeleteAsync(entity);
        await _repository.SaveChangesAsync();
        return new ApiResponse<bool>(true, "İzin talebi silindi", true);
    }
}
