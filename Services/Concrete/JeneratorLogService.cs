using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Enerji;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Enerji;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class JeneratorLogService : IJeneratorLogService
{
    private readonly IJeneratorLogRepository _repository;
    private readonly IMapper _mapper;

    public JeneratorLogService(IJeneratorLogRepository repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public async Task<ApiResponse<IEnumerable<JeneratorLogResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<JeneratorLogResponseDto>>(entities);
        return ApiResponse<IEnumerable<JeneratorLogResponseDto>>.SuccessResult(dtos);
    }

    public async Task<ApiResponse<JeneratorLogResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<JeneratorLogResponseDto>.ErrorResult("Jeneratör log bulunamadı");
        var dto = _mapper.Map<JeneratorLogResponseDto>(entity);
        return ApiResponse<JeneratorLogResponseDto>.SuccessResult(dto);
    }

    public async Task<ApiResponse<JeneratorLogResponseDto>> CreateAsync(JeneratorLogCreateDto dto)
    {
        var entity = _mapper.Map<JeneratorLog>(dto);
        await _repository.AddAsync(entity);
        var responseDto = _mapper.Map<JeneratorLogResponseDto>(entity);
        return ApiResponse<JeneratorLogResponseDto>.SuccessResult(responseDto, "Jeneratör log oluşturuldu");
    }

    public async Task<ApiResponse<JeneratorLogResponseDto>> UpdateAsync(int id, JeneratorLogUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<JeneratorLogResponseDto>.ErrorResult("Jeneratör log bulunamadı");
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        var responseDto = _mapper.Map<JeneratorLogResponseDto>(entity);
        return ApiResponse<JeneratorLogResponseDto>.SuccessResult(responseDto, "Jeneratör log güncellendi");
    }

    public async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<bool>.ErrorResult("Jeneratör log bulunamadı");
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Jeneratör log silindi");
    }
}
