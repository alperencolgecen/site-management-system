using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Anket;
using SiteYonetimSistemi.API.Repositories.Interfaces;

namespace SiteYonetimSistemi.API.Repositories.Concrete;

public class ToplantiKararRepository : GenericRepository<ToplantiKarar>, IToplantiKararRepository
{
    public ToplantiKararRepository(AppDbContext context) : base(context)
    {
    }
}
