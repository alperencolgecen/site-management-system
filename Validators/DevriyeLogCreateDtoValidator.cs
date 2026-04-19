using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Guvenlik;

namespace SiteYonetimSistemi.API.Validators;

public class DevriyeLogCreateDtoValidator : AbstractValidator<DevriyeLogCreateDto>
{
    public DevriyeLogCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Devriye log bilgileri boş olamaz");
    }
}
