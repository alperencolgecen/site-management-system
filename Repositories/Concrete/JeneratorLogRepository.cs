using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Enerji;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class JeneratorLogRepository : GenericRepository<JeneratorLog>, IJeneratorLogRepository
{
    public JeneratorLogRepository(AppDbContext context) : base(context)
    {
    }
}
