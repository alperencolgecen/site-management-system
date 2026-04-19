using AutoMapper;
using SiteYonetimSistemi.API.DTOs.AkilliBina;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.AkilliBina;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class IOTUyariService : IIOTUyariService
{
    private readonly IIOTUyariRepository _repository;
    private readonly IMapper _mapper;

    public IOTUyariService(IIOTUyariRepository repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public async Task<ApiResponse<IEnumerable<IOTUyariResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<IOTUyariResponseDto>>(entities);
        return ApiResponse<IEnumerable<IOTUyariResponseDto>>.SuccessResult(dtos);
    }

    public async Task<ApiResponse<IOTUyariResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<IOTUyariResponseDto>.ErrorResult("IOT Uyarı bulunamadı");
        var dto = _mapper.Map<IOTUyariResponseDto>(entity);
        return ApiResponse<IOTUyariResponseDto>.SuccessResult(dto);
    }

    public async Task<ApiResponse<IOTUyariResponseDto>> CreateAsync(IOTUyariCreateDto dto)
    {
        var entity = _mapper.Map<IOTUyari>(dto);
        await _repository.AddAsync(entity);
        var responseDto = _mapper.Map<IOTUyariResponseDto>(entity);
        return ApiResponse<IOTUyariResponseDto>.SuccessResult(responseDto, "IOT Uyarı oluşturuldu");
    }

    public async Task<ApiResponse<IOTUyariResponseDto>> UpdateAsync(int id, IOTUyariUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<IOTUyariResponseDto>.ErrorResult("IOT Uyarı bulunamadı");
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        var responseDto = _mapper.Map<IOTUyariResponseDto>(entity);
        return ApiResponse<IOTUyariResponseDto>.SuccessResult(responseDto, "IOT Uyarı güncellendi");
    }

    public async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return ApiResponse<bool>.ErrorResult("IOT Uyarı bulunamadı");
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "IOT Uyarı silindi");
    }
}
