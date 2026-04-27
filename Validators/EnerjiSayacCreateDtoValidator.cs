using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Enerji;

namespace SiteYonetimSistemi.API.Validators;

public class EnerjiSayacCreateDtoValidator : AbstractValidator<EnerjiSayacCreateDto>
{
    public EnerjiSayacCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Enerji sayacı bilgileri boş olamaz");
    }
}
