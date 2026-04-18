using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.Guvenlik;

public class PersonelProgram : BaseEntityNoSoftDelete
{
    public int PersonelId { get; set; }
    public DateTime ProgramTarihi { get; set; }
    public int? VardiyaId { get; set; }
    public bool MesaiMi { get; set; } = false;

    // Navigation
    public Personel? Personel { get; set; }
    public Vardiya? Vardiya { get; set; }
}
