using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Operasyonel;

namespace SiteYonetimSistemi.API.Validators;

public class KargoTeslimatCreateDtoValidator : AbstractValidator<KargoTeslimatCreateDto>
{
    public KargoTeslimatCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Kargo teslimat bilgileri boş olamaz");
    }
}
