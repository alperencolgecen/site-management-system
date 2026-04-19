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
        return new ApiResponse<IEnumerable<SayacOkumResponseDto>>(dtos);
    }

    public async Task<ApiResponse<SayacOkumResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<SayacOkumResponseDto>("Sayaç okuma bulunamadı", false);
        var dto = _mapper.Map<SayacOkumResponseDto>(entity);
        return new ApiResponse<SayacOkumResponseDto>(dto);
    }

    public async Task<ApiResponse<SayacOkumResponseDto>> CreateAsync(SayacOkumCreateDto dto)
    {
        var entity = _mapper.Map<SayacOkum>(dto);
        await _repository.AddAsync(entity);
        await _repository.SaveChangesAsync();
        var responseDto = _mapper.Map<SayacOkumResponseDto>(entity);
        return new ApiResponse<SayacOkumResponseDto>(responseDto, "Sayaç okuma oluşturuldu", true);
    }

    public async Task<ApiResponse<SayacOkumResponseDto>> UpdateAsync(int id, SayacOkumUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<SayacOkumResponseDto>("Sayaç okuma bulunamadı", false);
        _mapper.Map(dto, entity);
        await _repository.UpdateAsync(entity);
        await _repository.SaveChangesAsync();
        var responseDto = _mapper.Map<SayacOkumResponseDto>(entity);
        return new ApiResponse<SayacOkumResponseDto>(responseDto, "Sayaç okuma güncellendi", true);
    }

    public async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null)
            return new ApiResponse<bool>("Sayaç okuma bulunamadı", false);
        await _repository.DeleteAsync(entity);
        await _repository.SaveChangesAsync();
        return new ApiResponse<bool>(true, "Sayaç okuma silindi", true);
    }
}
