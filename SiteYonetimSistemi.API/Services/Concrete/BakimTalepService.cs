using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.TeknikBakim;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.TeknikBakim;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;
using SiteYonetimSistemi.API.Data;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class BakimTalepService : IBakimTalepService
{
    protected readonly IBakimTalepRepository _repository;
    protected readonly AppDbContext _context;
    protected readonly IMapper _mapper;

    public BakimTalepService(IBakimTalepRepository repository, AppDbContext context, IMapper mapper)
    {
        _repository = repository;
        _context = context;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<BakimTalepResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<BakimTalepResponseDto>>(entities);
        return ApiResponse<IEnumerable<BakimTalepResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<BakimTalepResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<BakimTalepResponseDto>.ErrorResult("Kayıt bulunamadı");
        return ApiResponse<BakimTalepResponseDto>.SuccessResult(_mapper.Map<BakimTalepResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<BakimTalepResponseDto>> CreateAsync(BakimTalepCreateDto dto)
    {
        var entity = _mapper.Map<BakimTalep>(dto);
        
        // Custom Logic: TalepNo format => BT-YYYYMMDD-XXXX
        var datePart = DateTime.Now.ToString("yyyyMMdd");
        var randPart = new Random().Next(1000, 9999).ToString();
        entity.TalepNo = $"BT-{datePart}-{randPart}";

        await _repository.AddAsync(entity);
        await _context.SaveChangesAsync();
        return ApiResponse<BakimTalepResponseDto>.SuccessResult(_mapper.Map<BakimTalepResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<BakimTalepResponseDto>> UpdateAsync(int id, BakimTalepUpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<BakimTalepResponseDto>.ErrorResult("Kayıt bulunamadı");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        await _context.SaveChangesAsync();
        return ApiResponse<BakimTalepResponseDto>.SuccessResult(_mapper.Map<BakimTalepResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("Kayıt bulunamadı");
        
        _repository.Remove(entity);
        await _context.SaveChangesAsync();
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
