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
        return ApiResponse<IEnumerable<IzinTalepResponseDto>>.SuccessResult(dtos);
    }

    public async Task<ApiResponse<IzinTalepResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<IzinTalepResponseDto>.ErrorResult("İzin talebi bulunamadı");
        var dto = _mapper.Map<IzinTalepResponseDto>(entity);
        return ApiResponse<IzinTalepResponseDto>.SuccessResult(dto);
    }

    public async Task<ApiResponse<IzinTalepResponseDto>> CreateAsync(IzinTalepCreateDto dto)
    {
        var entity = _mapper.Map<IzinTalep>(dto);
        await _repository.AddAsync(entity);
        var responseDto = _mapper.Map<IzinTalepResponseDto>(entity);
        return ApiResponse<IzinTalepResponseDto>.SuccessResult(responseDto, "İzin talebi oluşturuldu");
    }

    public async Task<ApiResponse<IzinTalepResponseDto>> UpdateAsync(int id, IzinTalepUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<IzinTalepResponseDto>.ErrorResult("İzin talebi bulunamadı");
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        var responseDto = _mapper.Map<IzinTalepResponseDto>(entity);
        return ApiResponse<IzinTalepResponseDto>.SuccessResult(responseDto, "İzin talebi güncellendi");
    }

    public async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<bool>.ErrorResult("İzin talebi bulunamadı");
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "İzin talebi silindi");
    }
}
