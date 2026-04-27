namespace SiteYonetimSistemi.API.Common;

public class ApiResponse<T>
{
    public bool Basarili { get; set; }
    public T? Veri { get; set; }
    public string? Mesaj { get; set; }
    public List<string> Hatalar { get; set; } = new();
    public int StatusKodu { get; set; }

    public static ApiResponse<T> Basari(T veri, string mesaj = "İşlem başarılı")
        => new() { Basarili = true, Veri = veri, Mesaj = mesaj, StatusKodu = 200 };

    public static ApiResponse<T> Hata(string mesaj, int statusKodu = 400)
        => new() { Basarili = false, Mesaj = mesaj, StatusKodu = statusKodu };

    public static ApiResponse<T> Hata(List<string> hatalar, int statusKodu = 400)
        => new() { Basarili = false, Hatalar = hatalar, StatusKodu = statusKodu };
}
