using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Enerji;

namespace SiteYonetimSistemi.API.Validators;

public class JeneratorLogCreateDtoValidator : AbstractValidator<JeneratorLogCreateDto>
{
    public JeneratorLogCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Jeneratör log bilgileri boş olamaz");
    }
}
