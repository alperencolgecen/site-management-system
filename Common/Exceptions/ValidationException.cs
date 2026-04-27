using System;
using System.Collections.Generic;

namespace SiteYonetimSistemi.API.Common.Exceptions
{
    public class ValidationException : Exception
    {
        public List<string> Hatalar { get; } = new();

        public ValidationException() : base("Bir veya daha fazla doğrulama hatası oluştu.")
        {
        }

        public ValidationException(string message) : base(message)
        {
            Hatalar.Add(message);
        }

        public ValidationException(List<string> hatalar) : base("Bir veya daha fazla doğrulama hatası oluştu.")
        {
            Hatalar = hatalar;
        }
    }
}
