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
        return ApiResponse<IEnumerable<IOTCihazResponseDto>>.SuccessResult(dtos);
    }

    public async Task<ApiResponse<IOTCihazResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<IOTCihazResponseDto>.ErrorResult("IOT Cihaz bulunamadı");
        var dto = _mapper.Map<IOTCihazResponseDto>(entity);
        return ApiResponse<IOTCihazResponseDto>.SuccessResult(dto);
    }

    public async Task<ApiResponse<IOTCihazResponseDto>> CreateAsync(IOTCihazCreateDto dto)
    {
        var entity = _mapper.Map<IOTCihaz>(dto);
        await _repository.AddAsync(entity);
        var responseDto = _mapper.Map<IOTCihazResponseDto>(entity);
        return ApiResponse<IOTCihazResponseDto>.SuccessResult(responseDto, "IOT Cihaz oluşturuldu");
    }

    public async Task<ApiResponse<IOTCihazResponseDto>> UpdateAsync(int id, IOTCihazUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<IOTCihazResponseDto>.ErrorResult("IOT Cihaz bulunamadı");
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        var responseDto = _mapper.Map<IOTCihazResponseDto>(entity);
        return ApiResponse<IOTCihazResponseDto>.SuccessResult(responseDto, "IOT Cihaz güncellendi");
    }

    public async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<bool>.ErrorResult("IOT Cihaz bulunamadı");
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "IOT Cihaz silindi");
    }
}
