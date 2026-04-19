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
        return new ApiResponse<IEnumerable<JeneratorLogResponseDto>>(dtos);
    }

    public async Task<ApiResponse<JeneratorLogResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<JeneratorLogResponseDto>("Jeneratör log bulunamadı", false);
        var dto = _mapper.Map<JeneratorLogResponseDto>(entity);
        return new ApiResponse<JeneratorLogResponseDto>(dto);
    }

    public async Task<ApiResponse<JeneratorLogResponseDto>> CreateAsync(JeneratorLogCreateDto dto)
    {
        var entity = _mapper.Map<JeneratorLog>(dto);
        await _repository.AddAsync(entity);
        await _repository.SaveChangesAsync();
        var responseDto = _mapper.Map<JeneratorLogResponseDto>(entity);
        return new ApiResponse<JeneratorLogResponseDto>(responseDto, "Jeneratör log oluşturuldu", true);
    }

    public async Task<ApiResponse<JeneratorLogResponseDto>> UpdateAsync(int id, JeneratorLogUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<JeneratorLogResponseDto>("Jeneratör log bulunamadı", false);
        _mapper.Map(dto, entity);
        await _repository.UpdateAsync(entity);
        await _repository.SaveChangesAsync();
        var responseDto = _mapper.Map<JeneratorLogResponseDto>(entity);
        return new ApiResponse<JeneratorLogResponseDto>(responseDto, "Jeneratör log güncellendi", true);
    }

    public async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<bool>("Jeneratör log bulunamadı", false);
        await _repository.DeleteAsync(entity);
        await _repository.SaveChangesAsync();
        return new ApiResponse<bool>(true, "Jeneratör log silindi", true);
    }
}
