using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Guvenlik;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class VardiyaDevirLogRepository : GenericRepository<VardiyaDevirLog>, IVardiyaDevirLogRepository
{
    public VardiyaDevirLogRepository(AppDbContext context) : base(context)
    {
    }
}
