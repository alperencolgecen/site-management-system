using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Muhasebe;

namespace SiteYonetimSistemi.API.Validators
{
    public class OdemeCreateDtoValidator : AbstractValidator<OdemeCreateDto>
    {
        public OdemeCreateDtoValidator()
        {
            RuleFor(x => x.TahakkukId)
                .NotEmpty()
                .WithMessage("Tahakkuk seçilmelidir.");

            RuleFor(x => x.Tutar)
                .GreaterThan(0)
                .WithMessage("Ödeme tutarı 0'dan büyük olmalıdır.");

            RuleFor(x => x.OdemeTarihi)
                .NotEmpty()
                .WithMessage("Ödeme tarihi belirtilmelidir.");

            RuleFor(x => x.OdemeYontemi)
                .NotEmpty()
                .WithMessage("Ödeme yöntemi seçilmelidir.")
                .MaximumLength(50)
                .WithMessage("Ödeme yöntemi en fazla 50 karakter olabilir.");
        }
    }
}
