using AutoMapper;
using SiteYonetimSistemi.API.DTOs.AkilliBina;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.AkilliBina;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class IOTCihazService : IIOTCihazService
{
    private readonly IIOTCihazRepository _repository;
    private readonly IMapper _mapper;

    public IOTCihazService(IIOTCihazRepository repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public async Task<ApiResponse<IEnumerable<IOTCihazResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<IOTCihazResponseDto>>(entities);
        return new ApiResponse<IEnumerable<IOTCihazResponseDto>>(dtos);
    }

    public async Task<ApiResponse<IOTCihazResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<IOTCihazResponseDto>("IOT Cihaz bulunamadı", false);
        var dto = _mapper.Map<IOTCihazResponseDto>(entity);
        return new ApiResponse<IOTCihazResponseDto>(dto);
    }

    public async Task<ApiResponse<IOTCihazResponseDto>> CreateAsync(IOTCihazCreateDto dto)
    {
        var entity = _mapper.Map<IOTCihaz>(dto);
        await _repository.AddAsync(entity);
        await _repository.SaveChangesAsync();
        var responseDto = _mapper.Map<IOTCihazResponseDto>(entity);
        return new ApiResponse<IOTCihazResponseDto>(responseDto, "IOT Cihaz oluşturuldu", true);
    }

    public async Task<ApiResponse<IOTCihazResponseDto>> UpdateAsync(int id, IOTCihazUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<IOTCihazResponseDto>("IOT Cihaz bulunamadı", false);
        _mapper.Map(dto, entity);
        await _repository.UpdateAsync(entity);
        await _repository.SaveChangesAsync();
        var responseDto = _mapper.Map<IOTCihazResponseDto>(entity);
        return new ApiResponse<IOTCihazResponseDto>(responseDto, "IOT Cihaz güncellendi", true);
    }

    public async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<bool>("IOT Cihaz bulunamadı", false);
        await _repository.DeleteAsync(entity);
        await _repository.SaveChangesAsync();
        return new ApiResponse<bool>(true, "IOT Cihaz silindi", true);
    }
}
