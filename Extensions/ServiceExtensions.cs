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
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IAidatService, SiteYonetimSistemi.API.Services.Concrete.AidatService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IOdemeService, SiteYonetimSistemi.API.Services.Concrete.OdemeService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IFaturaService, SiteYonetimSistemi.API.Services.Concrete.FaturaService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IGiderService, SiteYonetimSistemi.API.Services.Concrete.GiderService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IBankaHesapService, SiteYonetimSistemi.API.Services.Concrete.BankaHesapService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.ITedarikciService, SiteYonetimSistemi.API.Services.Concrete.TedarikciService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IHukukiTakipService, SiteYonetimSistemi.API.Services.Concrete.HukukiTakipService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IAnketService, SiteYonetimSistemi.API.Services.Concrete.AnketService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IAnketSoruService, SiteYonetimSistemi.API.Services.Concrete.AnketSoruService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IGenelToplantiService, SiteYonetimSistemi.API.Services.Concrete.GenelToplantiService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.ISistemAyarService, SiteYonetimSistemi.API.Services.Concrete.SistemAyarService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IDenetimLogService, SiteYonetimSistemi.API.Services.Concrete.DenetimLogService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.ISakinService, SiteYonetimSistemi.API.Services.Concrete.SakinService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IMulkIyesiService, SiteYonetimSistemi.API.Services.Concrete.MulkIyesiService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IKiralamaService, SiteYonetimSistemi.API.Services.Concrete.KiralamaService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IAileUyesiService, SiteYonetimSistemi.API.Services.Concrete.AileUyesiService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IAracService, SiteYonetimSistemi.API.Services.Concrete.AracService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IErisimKartiService, SiteYonetimSistemi.API.Services.Concrete.ErisimKartiService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IEvcilHayvanService, SiteYonetimSistemi.API.Services.Concrete.EvcilHayvanService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.ISiteService, SiteYonetimSistemi.API.Services.Concrete.SiteService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IEtapService, SiteYonetimSistemi.API.Services.Concrete.EtapService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IBlokService, SiteYonetimSistemi.API.Services.Concrete.BlokService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IBirimService, SiteYonetimSistemi.API.Services.Concrete.BirimService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IOrtakAlanService, SiteYonetimSistemi.API.Services.Concrete.OrtakAlanService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IOtoparkAlaniService, SiteYonetimSistemi.API.Services.Concrete.OtoparkAlaniService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IDepoService, SiteYonetimSistemi.API.Services.Concrete.DepoService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IDuyuruService, SiteYonetimSistemi.API.Services.Concrete.DuyuruService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IMesajService, SiteYonetimSistemi.API.Services.Concrete.MesajService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IBildirimLogService, SiteYonetimSistemi.API.Services.Concrete.BildirimLogService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IPersonelService, SiteYonetimSistemi.API.Services.Concrete.PersonelService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IGirisKayitService, SiteYonetimSistemi.API.Services.Concrete.GirisKayitService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IZiyaretciKayitService, SiteYonetimSistemi.API.Services.Concrete.ZiyaretciKayitService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IDevriyeLogService, SiteYonetimSistemi.API.Services.Concrete.DevriyeLogService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IKargoTeslimatService, SiteYonetimSistemi.API.Services.Concrete.KargoTeslimatService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IKayipBuluntuService, SiteYonetimSistemi.API.Services.Concrete.KayipBuluntuService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.ISosyalEtkinlikService, SiteYonetimSistemi.API.Services.Concrete.SosyalEtkinlikService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.ITesisService, SiteYonetimSistemi.API.Services.Concrete.TesisService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IRezervasyonService, SiteYonetimSistemi.API.Services.Concrete.RezervasyonService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IUyelikPaketService, SiteYonetimSistemi.API.Services.Concrete.UyelikPaketService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IBakimTalepService, SiteYonetimSistemi.API.Services.Concrete.BakimTalepService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IIsEmriService, SiteYonetimSistemi.API.Services.Concrete.IsEmriService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IBakimPlanService, SiteYonetimSistemi.API.Services.Concrete.BakimPlanService>();
        services.AddScoped<SiteYonetimSistemi.API.Services.Interfaces.IDemirbasService, SiteYonetimSistemi.API.Services.Concrete.DemirbasService>();

        services.AddAutoMapper(typeof(SiteYonetimSistemi.API.Helpers.MappingProfile));

        return services;
    }
}
