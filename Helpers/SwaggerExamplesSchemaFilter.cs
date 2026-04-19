using Microsoft.OpenApi.Any;
using Microsoft.OpenApi.Models;
using Swashbuckle.AspNetCore.SwaggerGen;

namespace SiteYonetimSistemi.API.Helpers;

public class SwaggerExamplesSchemaFilter : ISchemaFilter
{
    private static readonly Random _random = new Random();
    private int _counter = 1;

    public void Apply(OpenApiSchema schema, SchemaFilterContext context)
    {
        if (schema.Properties == null) return;

        var typeName = context.Type.Name.ToLower();

        foreach (var property in schema.Properties)
        {
            var propName = property.Key.ToLower();
            var propSchema = property.Value;

            // Skip if already has example
            if (propSchema.Example != null) continue;

            // Set example based on property name patterns
            SetExampleByPropertyName(propSchema, propName, typeName);
        }
    }

    private void SetExampleByPropertyName(OpenApiSchema schema, string propName, string typeName)
    {
        // IDs
        if (propName.EndsWith("id") || propName == "id")
        {
            schema.Example = new OpenApiInteger(_counter++);
            return;
        }

        // Names (Ad, Isim, etc.)
        if (propName.Contains("ad") || propName.Contains("isim") || propName == "ad")
        {
            if (typeName.Contains("site")) schema.Example = new OpenApiString("Palmiye Sitesi");
            else if (typeName.Contains("blok")) schema.Example = new OpenApiString("A Blok");
            else if (typeName.Contains("tesis")) schema.Example = new OpenApiString("Fitness Salonu");
            else if (typeName.Contains("gorev")) schema.Example = new OpenApiString("Bahçe Bakımı");
            else if (typeName.Contains("belge")) schema.Example = new OpenApiString("Site Yönetim Planı 2024");
            else schema.Example = new OpenApiString("Ahmet");
            return;
        }

        // Soyad
        if (propName.Contains("soyad"))
        {
            schema.Example = new OpenApiString("Yılmaz");
            return;
        }

        // TC Kimlik
        if (propName.Contains("tc") || propName.Contains("kimlik"))
        {
            schema.Example = new OpenApiString("12345678901");
            return;
        }

        // Email/Eposta
        if (propName.Contains("eposta") || propName.Contains("email") || propName.Contains("mail"))
        {
            if (typeName.Contains("auth")) schema.Example = new OpenApiString("admin@macmng.com");
            else schema.Example = new OpenApiString("kullanici@example.com");
            return;
        }

        // Password/Sifre
        if (propName.Contains("sifre") || propName.Contains("password"))
        {
            schema.Example = new OpenApiString("mac-mng");
            return;
        }

        // Telefon
        if (propName.Contains("telefon"))
        {
            schema.Example = new OpenApiString("05551234567");
            return;
        }

        // Tutar/Amount
        if (propName.Contains("tutar") || propName.Contains("fiyat") || propName.Contains("ucret"))
        {
            schema.Example = new OpenApiDouble(500.00);
            return;
        }

        // Tarihler
        if (propName.Contains("tarih") || propName.Contains("date"))
        {
            if (propName.Contains("dogum")) schema.Example = new OpenApiDateTime(new DateTime(1990, 5, 15));
            else if (propName.Contains("baslangic") || propName.Contains("start")) schema.Example = new OpenApiDateTime(DateTime.Now);
            else if (propName.Contains("bitis") || propName.Contains("end")) schema.Example = new OpenApiDateTime(DateTime.Now.AddDays(30));
            else if (propName.Contains("son")) schema.Example = new OpenApiDateTime(DateTime.Now.AddDays(7));
            else schema.Example = new OpenApiDateTime(DateTime.Now);
            return;
        }

        // Saatler
        if (propName.Contains("saat") || propName.Contains("time"))
        {
            if (propName.Contains("baslangic")) schema.Example = new OpenApiDateTime(DateTime.Now.AddDays(1).AddHours(10));
            else if (propName.Contains("bitis")) schema.Example = new OpenApiDateTime(DateTime.Now.AddDays(1).AddHours(12));
            else schema.Example = new OpenApiString("14:00");
            return;
        }

        // Aciklama/Description
        if (propName.Contains("aciklama") || propName.Contains("description") || propName.Contains("icerik"))
        {
            if (typeName.Contains("aidat")) schema.Example = new OpenApiString("Nisan 2024 aidatı");
            else if (typeName.Contains("bakim")) schema.Example = new OpenApiString("Asansör arızası - 2 gündür çalışmıyor");
            else if (typeName.Contains("gorev")) schema.Example = new OpenApiString("Site bahçesinin haftalık bakımı");
            else schema.Example = new OpenApiString("Açıklama metni");
            return;
        }

        // Konu/Subject
        if (propName.Contains("konu") || propName.Contains("subject"))
        {
            schema.Example = new OpenApiString("Asansör arızası");
            return;
        }

        // Kategori/Category
        if (propName.Contains("kategori"))
        {
            if (typeName.Contains("bakim")) schema.Example = new OpenApiString("Bakim");
            else if (typeName.Contains("gider")) schema.Example = new OpenApiString("Elektrik");
            else if (typeName.Contains("duyuru")) schema.Example = new OpenApiString("Genel");
            else schema.Example = new OpenApiString("Genel");
            return;
        }

        // Oncelik/Priority
        if (propName.Contains("oncelik"))
        {
            schema.Example = new OpenApiString("Yuksek");
            return;
        }

        // Plaka
        if (propName.Contains("plaka"))
        {
            schema.Example = new OpenApiString("34ABC123");
            return;
        }

        // Marka/Brand
        if (propName.Contains("marka"))
        {
            schema.Example = new OpenApiString("Toyota");
            return;
        }

        // Model
        if (propName == "model" || propName.Contains("modeli"))
        {
            schema.Example = new OpenApiString("Corolla");
            return;
        }

        // Renk/Color
        if (propName.Contains("renk"))
        {
            schema.Example = new OpenApiString("Beyaz");
            return;
        }

        // Yil/Year
        if (propName.Contains("yil"))
        {
            schema.Example = new OpenApiInteger(2020);
            return;
        }

        // Park Yeri
        if (propName.Contains("park"))
        {
            schema.Example = new OpenApiString("A-101-1");
            return;
        }

        // Adres
        if (propName.Contains("adres"))
        {
            schema.Example = new OpenApiString("Atatürk Mah. Cumhuriyet Cad. No:1");
            return;
        }

        // Vergi
        if (propName.Contains("vergi"))
        {
            if (propName.Contains("numara") || propName.Contains("no")) schema.Example = new OpenApiString("1234567890");
            else if (propName.Contains("daire")) schema.Example = new OpenApiString("Kadıköy");
            return;
        }

        // Metrekare
        if (propName.Contains("metrekare") || propName.Contains("m2"))
        {
            schema.Example = new OpenApiInteger(120);
            return;
        }

        // Oda Sayisi
        if (propName.Contains("oda"))
        {
            schema.Example = new OpenApiInteger(3);
            return;
        }

        // Balkon
        if (propName.Contains("balkon"))
        {
            schema.Example = new OpenApiInteger(1);
            return;
        }

        // Kat
        if (propName == "kat" || propName.Contains("katno"))
        {
            schema.Example = new OpenApiInteger(1);
            return;
        }

        // Asansor
        if (propName.Contains("asansor"))
        {
            schema.Example = new OpenApiInteger(2);
            return;
        }

        // Kapasite
        if (propName.Contains("kapasite"))
        {
            schema.Example = new OpenApiInteger(20);
            return;
        }

        // Kisi Sayisi
        if (propName.Contains("kisi") || propName.Contains("sayisi"))
        {
            schema.Example = new OpenApiInteger(4);
            return;
        }

        // Odeme Yontemi
        if (propName.Contains("yontem") || propName.Contains("method"))
        {
            schema.Example = new OpenApiString("Nakit");
            return;
        }

        // Hedef Kitle
        if (propName.Contains("hedef"))
        {
            schema.Example = new OpenApiString("TumSakinler");
            return;
        }

        // Donem
        if (propName.Contains("donem"))
        {
            schema.Example = new OpenApiString("2024-04");
            return;
        }

        // Yakinlik
        if (propName.Contains("yakinlik"))
        {
            schema.Example = new OpenApiString("Eş");
            return;
        }

        // Seri No
        if (propName.Contains("seri") || propName.Contains("serino"))
        {
            schema.Example = new OpenApiString("SN123456789");
            return;
        }

        // Boolean flags
        if (schema.Type == "boolean")
        {
            if (propName.Contains("mi") || propName.Contains("mu") || propName.Contains("flag"))
            {
                schema.Example = new OpenApiBoolean(false);
                return;
            }
        }

        // Integer counts
        if (schema.Type == "integer" && (propName.Contains("sayi") || propName.Contains("count")))
        {
            schema.Example = new OpenApiInteger(1);
            return;
        }

        // Dosya Yolu
        if (propName.Contains("dosya") || propName.Contains("yolu"))
        {
            schema.Example = new OpenApiString("/documents/dosya.pdf");
            return;
        }

        // Tip/Type
        if (propName.Contains("tip") && propName != "telefon")
        {
            schema.Example = new OpenApiString("Genel");
            return;
        }

        // Baslik/Title
        if (propName.Contains("baslik"))
        {
            if (typeName.Contains("duyuru")) schema.Example = new OpenApiString("Site Genel Kurulu");
            else if (typeName.Contains("anket")) schema.Example = new OpenApiString("Site Memnuniyet Anketi");
            else schema.Example = new OpenApiString("Başlık");
            return;
        }

        // Durum/Status
        if (propName.Contains("durum"))
        {
            schema.Example = new OpenApiString("Aktif");
            return;
        }

        // Baro Sicil
        if (propName.Contains("baro") || propName.Contains("sicil"))
        {
            schema.Example = new OpenApiString("12345");
            return;
        }

        // Kurum
        if (propName.Contains("kurum"))
        {
            schema.Example = new OpenApiString("Örnek Kurum Ltd. Şti.");
            return;
        }

        // Belge Tipi
        if (propName.Contains("belgetipi"))
        {
            schema.Example = new OpenApiString("YonetimPlani");
            return;
        }

        // Birim No
        if (propName.Contains("birimno"))
        {
            schema.Example = new OpenApiString("A-101");
            return;
        }

        // Default for strings
        if (schema.Type == "string" && schema.Example == null)
        {
            schema.Example = new OpenApiString("Örnek değer");
        }
        // Default for integers
        else if (schema.Type == "integer" && schema.Example == null)
        {
            schema.Example = new OpenApiInteger(1);
        }
        // Default for numbers
        else if (schema.Type == "number" && schema.Example == null)
        {
            schema.Example = new OpenApiDouble(100.00);
        }
        // Default for booleans
        else if (schema.Type == "boolean" && schema.Example == null)
        {
            schema.Example = new OpenApiBoolean(false);
        }
    }
}
