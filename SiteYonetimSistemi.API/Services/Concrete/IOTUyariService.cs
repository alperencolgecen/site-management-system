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
        return new ApiResponse<IEnumerable<IOTUyariResponseDto>>(dtos);
    }

    public async Task<ApiResponse<IOTUyariResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<IOTUyariResponseDto>("IOT Uyarı bulunamadı", false);
        var dto = _mapper.Map<IOTUyariResponseDto>(entity);
        return new ApiResponse<IOTUyariResponseDto>(dto);
    }

    public async Task<ApiResponse<IOTUyariResponseDto>> CreateAsync(IOTUyariCreateDto dto)
    {
        var entity = _mapper.Map<IOTUyari>(dto);
        await _repository.AddAsync(entity);
        await _repository.SaveChangesAsync();
        var responseDto = _mapper.Map<IOTUyariResponseDto>(entity);
        return new ApiResponse<IOTUyariResponseDto>(responseDto, "IOT Uyarı oluşturuldu", true);
    }

    public async Task<ApiResponse<IOTUyariResponseDto>> UpdateAsync(int id, IOTUyariUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<IOTUyariResponseDto>("IOT Uyarı bulunamadı", false);
        _mapper.Map(dto, entity);
        await _repository.UpdateAsync(entity);
        await _repository.SaveChangesAsync();
        var responseDto = _mapper.Map<IOTUyariResponseDto>(entity);
        return new ApiResponse<IOTUyariResponseDto>(responseDto, "IOT Uyarı güncellendi", true);
    }

    public async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<bool>("IOT Uyarı bulunamadı", false);
        await _repository.DeleteAsync(entity);
        await _repository.SaveChangesAsync();
        return new ApiResponse<bool>(true, "IOT Uyarı silindi", true);
    }
}
