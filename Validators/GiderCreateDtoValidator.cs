using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Muhasebe;

namespace SiteYonetimSistemi.API.Validators;

public class GiderCreateDtoValidator : AbstractValidator<GiderCreateDto>
{
    public GiderCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Gider bilgileri boş olamaz");
    }
}
