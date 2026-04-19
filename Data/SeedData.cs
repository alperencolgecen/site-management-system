using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Models.KullaniciYetki;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Data
{
    public static class SeedData
    {
        public static async Task SeedAsync(AppDbContext context)
        {
            // Roller
            if (!await context.Roller.AnyAsync())
            {
                await context.Roller.AddRangeAsync(new List<Rol>
                {
                    new Rol { RolAdi = "Admin", Aciklama = "Sistem yöneticisi", YetkiSeviyesi = 5, SistemRolumu = true },
                    new Rol { RolAdi = "YonetimKurulu", Aciklama = "Yönetim kurulu üyesi", YetkiSeviyesi = 4, SistemRolumu = true },
                    new Rol { RolAdi = "Muhasebe", Aciklama = "Muhasebe personeli", YetkiSeviyesi = 3, SistemRolumu = true },
                    new Rol { RolAdi = "Guvenlik", Aciklama = "Güvenlik personeli", YetkiSeviyesi = 2, SistemRolumu = true },
                    new Rol { RolAdi = "Teknik", Aciklama = "Teknik personel", YetkiSeviyesi = 2, SistemRolumu = true },
                    new Rol { RolAdi = "Sakin", Aciklama = "Site sakini", YetkiSeviyesi = 1, SistemRolumu = true },
                });
                await context.SaveChangesAsync();
            }

            // Admin kullanıcı
            Kullanici? admin = null;
            if (!await context.Kullanicilar.AnyAsync())
            {
                admin = new Kullanici
                {
                    Ad = "Sistem",
                    Soyad = "Admin",
                    Eposta = "admin@siteyonetim.com",
                    SifreHash = BCrypt.Net.BCrypt.HashPassword("Admin123!"),
                    AktifMi = true,
                    OlusturulmaTarihi = DateTime.Now
                };
                await context.Kullanicilar.AddAsync(admin);
                await context.SaveChangesAsync();
            }
            else
            {
                admin = await context.Kullanicilar.FirstOrDefaultAsync(k => k.Eposta == "admin@siteyonetim.com");
            }

            // Admin kullanıcıya Admin rolü ata
            if (admin != null && !await context.KullaniciRolleri.AnyAsync(kr => kr.KullaniciId == admin.Id))
            {
                var adminRol = await context.Roller.FirstOrDefaultAsync(r => r.RolAdi == "Admin");
                if (adminRol != null)
                {
                    await context.KullaniciRolleri.AddAsync(new KullaniciRol
                    {
                        KullaniciId = admin.Id,
                        RolId = adminRol.Id,
                        SiteId = null,
                        VerenKullaniciId = null,
                        SonGecerlilikTarihi = null
                    });
                    await context.SaveChangesAsync();
                }
            }

            // OdemeYontemleri
            if (!await context.OdemeYontemleri.AnyAsync())
            {
                await context.OdemeYontemleri.AddRangeAsync(
                    new OdemeYontemi { Kod = "NAKIT", Etiket = "Nakit", IslemUcretOrani = 0 },
                    new OdemeYontemi { Kod = "KREDI_KARTI", Etiket = "Kredi Kartı", IslemUcretOrani = 0.015m },
                    new OdemeYontemi { Kod = "EFT", Etiket = "EFT/Havale", IslemUcretOrani = 0 },
                    new OdemeYontemi { Kod = "ONLINE", Etiket = "Online Ödeme", IslemUcretOrani = 0.025m }
                );
                await context.SaveChangesAsync();
            }

            // BirimTipleri
            if (!await context.BirimTipleri.AnyAsync())
            {
                await context.BirimTipleri.AddRangeAsync(
                    new BirimTipi { Kod = "DAIRE", Etiket = "Daire" },
                    new BirimTipi { Kod = "OFIS", Etiket = "Ofis" },
                    new BirimTipi { Kod = "DUKKAN", Etiket = "Dükkan" },
                    new BirimTipi { Kod = "VILLA", Etiket = "Villa" }
                );
                await context.SaveChangesAsync();
            }
        }
    }
}
