namespace SiteYonetimSistemi.API.Models.Base;

public abstract class BaseEntity
{
    public int Id { get; set; }
    public DateTime OlusturulmaTarihi { get; set; } = DateTime.Now;
    public DateTime? GuncellemeTarihi { get; set; }
    public bool SilindiMi { get; set; } = false;
}
