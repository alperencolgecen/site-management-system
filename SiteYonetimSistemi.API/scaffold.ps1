$entities = @{
    "SiteYapisi" = @("Site", "Etap", "Blok", "Birim", "OrtakAlan", "OtoparkAlani", "Depo");
    "KiraciYonetimi" = @("Sakin", "MulkIyesi", "Kiralama", "AileUyesi", "Arac", "ErisimKarti", "EvcilHayvan");
    "Muhasebe" = @("AidatTahakkuk", "Odeme", "Fatura", "Gider", "BankaHesap", "Tedarikci", "HukukiTakip");
    "Guvenlik" = @("Personel", "GirisKayit", "ZiyaretciKayit", "DevriyeLog");
    "TeknikBakim" = @("BakimTalep", "IsEmri", "BakimPlan", "Demirbas");
    "Iletisim" = @("Duyuru", "Mesaj", "BildirimLog");
    "Rezervasyon" = @("Tesis", "Rezervasyon", "UyelikPaket");
    "Anket" = @("Anket", "AnketSoru", "GenelToplanti");
    "Operasyonel" = @("KargoTeslimat", "KayipBuluntu", "SosyalEtkinlik");
    "Sistem" = @("SistemAyar", "DenetimLog");
}

$basePath = "."

# Create DTO Directories
New-Item -ItemType Directory -Force -Path "$basePath\DTOs" | Out-Null
New-Item -ItemType Directory -Force -Path "$basePath\Services\Interfaces" | Out-Null
New-Item -ItemType Directory -Force -Path "$basePath\Services\Concrete" | Out-Null
New-Item -ItemType Directory -Force -Path "$basePath\Helpers" | Out-Null
New-Item -ItemType Directory -Force -Path "$basePath\Extensions" | Out-Null

$mappingLines = @()
$diLines = @()

foreach ($module in $entities.Keys) {
    New-Item -ItemType Directory -Force -Path "$basePath\DTOs\$module" | Out-Null
    
    foreach ($entity in $entities[$module]) {
        # DTOs
        $createDto = @"
namespace SiteYonetimSistemi.API.DTOs.$module;
public class $($entity)CreateDto { }
"@
        $updateDto = @"
namespace SiteYonetimSistemi.API.DTOs.$module;
public class $($entity)UpdateDto { public int Id { get; set; } }
"@
        $responseDto = @"
namespace SiteYonetimSistemi.API.DTOs.$module;
public class $($entity)ResponseDto { public int Id { get; set; } }
"@
        Set-Content -Path "$basePath\DTOs\$module\$($entity)CreateDto.cs" -Value $createDto -Encoding UTF8
        Set-Content -Path "$basePath\DTOs\$module\$($entity)UpdateDto.cs" -Value $updateDto -Encoding UTF8
        Set-Content -Path "$basePath\DTOs\$module\$($entity)ResponseDto.cs" -Value $responseDto -Encoding UTF8

        $mappingLines += "        CreateMap<SiteYonetimSistemi.API.Models.${module}.$entity, SiteYonetimSistemi.API.DTOs.${module}.$($entity)CreateDto>().ReverseMap();"
        $mappingLines += "        CreateMap<SiteYonetimSistemi.API.Models.${module}.$entity, SiteYonetimSistemi.API.DTOs.${module}.$($entity)UpdateDto>().ReverseMap();"
        $mappingLines += "        CreateMap<SiteYonetimSistemi.API.Models.${module}.$entity, SiteYonetimSistemi.API.DTOs.${module}.$($entity)ResponseDto>().ReverseMap();"

        # Special Service Name Handling
        $serviceName = $entity
        if ($entity -eq "AidatTahakkuk") { $serviceName = "Aidat" }
        
        # Interface
        $interfaceContent = @"
using System.Collections.Generic;
using System.Threading.Tasks;
using SiteYonetimSistemi.API.DTOs.$module;
using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Services.Interfaces;

public interface I$($serviceName)Service
{
    Task<ApiResponse<IEnumerable<$($entity)ResponseDto>>> GetAllAsync();
    Task<ApiResponse<$($entity)ResponseDto>> GetByIdAsync(int id);
    Task<ApiResponse<$($entity)ResponseDto>> CreateAsync($($entity)CreateDto dto);
    Task<ApiResponse<$($entity)ResponseDto>> UpdateAsync(int id, $($entity)UpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}
"@
        # Custom Interface Methods for Specific Services
        if ($serviceName -eq "Aidat") {
            $interfaceContent = $interfaceContent.Replace("}", "    Task<ApiResponse<IEnumerable<$($entity)ResponseDto>>> GetGecikmisAidatlarAsync(int siteId);`r`n    Task<ApiResponse<decimal>> GetToplamBorcAsync(int birimId);`r`n}")
        }
        
        Set-Content -Path "$basePath\Services\Interfaces\I$($serviceName)Service.cs" -Value $interfaceContent -Encoding UTF8

        # Implementation
        $implContent = @"
using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using SiteYonetimSistemi.API.DTOs.$module;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.$module;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Services.Concrete;

public class $($serviceName)Service : I$($serviceName)Service
{
    protected readonly IGenericRepository<$entity> _repository;
    protected readonly IMapper _mapper;

    public $($serviceName)Service(IGenericRepository<$entity> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse<IEnumerable<$($entity)ResponseDto>>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        var dtos = _mapper.Map<IEnumerable<$($entity)ResponseDto>>(entities);
        return ApiResponse<IEnumerable<$($entity)ResponseDto>>.SuccessResult(dtos);
    }

    public virtual async Task<ApiResponse<$($entity)ResponseDto>> GetByIdAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<$($entity)ResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        return ApiResponse<$($entity)ResponseDto>.SuccessResult(_mapper.Map<$($entity)ResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<$($entity)ResponseDto>> CreateAsync($($entity)CreateDto dto)
    {
        var entity = _mapper.Map<$entity>(dto);
        await _repository.AddAsync(entity);
        return ApiResponse<$($entity)ResponseDto>.SuccessResult(_mapper.Map<$($entity)ResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<$($entity)ResponseDto>> UpdateAsync(int id, $($entity)UpdateDto dto)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<$($entity)ResponseDto>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _mapper.Map(dto, entity);
        _repository.Update(entity);
        return ApiResponse<$($entity)ResponseDto>.SuccessResult(_mapper.Map<$($entity)ResponseDto>(entity));
    }

    public virtual async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var entity = await _repository.GetByIdAsync(id);
        if (entity == null) return ApiResponse<bool>.ErrorResult("KayÄ±t bulunamadÄ±");
        
        _repository.Remove(entity);
        return ApiResponse<bool>.SuccessResult(true, "Silindi");
    }
}
"@
        Set-Content -Path "$basePath\Services\Concrete\$($serviceName)Service.cs" -Value $implContent -Encoding UTF8

        $diLines += "        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.I$($serviceName)Service, SiteYonetimSistemi.API.Services.Concrete.$($serviceName)Service>();"
    }
}

# Generate MappingProfile.cs
$mappingContent = @"
using AutoMapper;

namespace SiteYonetimSistemi.API.Helpers;

public class MappingProfile : Profile
{
    public MappingProfile()
    {
$($mappingLines -join "`r`n")
    }
}
"@
Set-Content -Path "$basePath\Helpers\MappingProfile.cs" -Value $mappingContent -Encoding UTF8

# Generate ServiceExtensions.cs
$extContent = @"
using Microsoft.Extensions.DependencyInjection;
using SiteYonetimSistemi.API.Repositories.Interfaces;
using SiteYonetimSistemi.API.Repositories.Concrete;

namespace SiteYonetimSistemi.API.Extensions;

public static class ServiceExtensions
{
    public static IServiceCollection AddApplicationServices(this IServiceCollection services)
    {
        // Repositories
        services.AddScoped(typeof(IGenericRepository<>), typeof(GenericRepository<>));
        services.AddScoped<IAidatRepository, AidatRepository>();
        services.AddScoped<IBakimTalepRepository, BakimTalepRepository>();
        services.AddScoped<ISakinRepository, SakinRepository>();
        services.AddScoped<IRezervasyonRepository, RezervasyonRepository>();

        // Services
$($diLines -join "`r`n")

        services.AddAutoMapper(typeof(SiteYonetimSistemi.API.Helpers.MappingProfile));

        return services;
    }
}
"@
Set-Content -Path "$basePath\Extensions\ServiceExtensions.cs" -Value $extContent -Encoding UTF8

Write-Host "Scaffolding Complete."
