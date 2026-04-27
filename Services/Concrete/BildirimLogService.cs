using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.Iletisim;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Iletisim;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class BildirimLogService : IBildirimLogService
{
    protected readonly IGenericRepository<BildirimLog> _repository;
    protected readonly IMapper _mapper;

    public BildirimLogService(IGenericRepository<BildirimLog> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<BildirimLogResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<BildirimLogResponseDto>>(entities);
        return ApiResponse<IEnumerable<BildirimLogResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<BildirimLogResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<BildirimLogResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<BildirimLogResponseDto>.SuccessResult(_mapper.Map<BildirimLogResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<BildirimLogResponseDto>> CreateAsync(BildirimLogCreateDto dto)
    {
        var entity = _mapper.Map<BildirimLog>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<BildirimLogResponseDto>.SuccessResult(_mapper.Map<BildirimLogResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<BildirimLogResponseDto>> UpdateAsync(int id, BildirimLogUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<BildirimLogResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<BildirimLogResponseDto>.SuccessResult(_mapper.Map<BildirimLogResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
