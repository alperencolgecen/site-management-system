using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Cografya;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class UlkeRepository : GenericRepository<Ulke>, IUlkeRepository
{
    public UlkeRepository(AppDbContext context) : base(context)
    {
    }
}
