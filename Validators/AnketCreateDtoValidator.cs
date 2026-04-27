using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Anket;

namespace SiteYonetimSistemi.API.Validators;

public class AnketCreateDtoValidator : AbstractValidator<AnketCreateDto>
{
    public AnketCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Anket bilgileri boş olamaz");
    }
}
