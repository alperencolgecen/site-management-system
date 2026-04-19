using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Enerji;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Enerji;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class SayacOkumService : ISayacOkumService
{
    private readonly ISayacOkumRepository _repository;
    private readonly IMapper _mapper;

    public SayacOkumService(ISayacOkumRepository repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public async Task<ApiResponse<IEnumerable<SayacOkumResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<SayacOkumResponseDto>>(entities);
        return ApiResponse<IEnumerable<SayacOkumResponseDto>>.SuccessResult(dtos);
    }

    public async Task<ApiResponse<SayacOkumResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<SayacOkumResponseDto>.ErrorResult("Sayaç okuma bulunamadı");
        var dto = _mapper.Map<SayacOkumResponseDto>(entity);
        return ApiResponse<SayacOkumResponseDto>.SuccessResult(dto);
    }

    public async Task<ApiResponse<SayacOkumResponseDto>> CreateAsync(SayacOkumCreateDto dto)
    {
        var entity = _mapper.Map<SayacOkum>(dto);
        await _repository.AddAsync(entity);
        var responseDto = _mapper.Map<SayacOkumResponseDto>(entity);
        return ApiResponse<SayacOkumResponseDto>.SuccessResult(responseDto, "Sayaç okuma oluşturuldu");
    }

    public async Task<ApiResponse<SayacOkumResponseDto>> UpdateAsync(int id, SayacOkumUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<SayacOkumResponseDto>.ErrorResult("Sayaç okuma bulunamadı");
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        var responseDto = _mapper.Map<SayacOkumResponseDto>(entity);
        return ApiResponse<SayacOkumResponseDto>.SuccessResult(responseDto, "Sayaç okuma güncellendi");
    }

    public async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<bool>.ErrorResult("Sayaç okuma bulunamadı");
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Sayaç okuma silindi");
    }
}
