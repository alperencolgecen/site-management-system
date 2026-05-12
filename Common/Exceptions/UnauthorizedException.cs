using System;

namespace SiteYonetimSistemi.API.Common.Exceptions
{
    public class UnauthorizedException : Exception
    {
        public UnauthorizedException(string message) : base(message)
        {
        }
        
        public UnauthorizedException() : base("Bu işlem için yetkiniz bulunmamaktadır.")
        {
        }
    }
}
