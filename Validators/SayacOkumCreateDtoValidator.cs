using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Enerji;

namespace SiteYonetimSistemi.API.Validators;

public class SayacOkumCreateDtoValidator : AbstractValidator<SayacOkumCreateDto>
{
    public SayacOkumCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Sayaç okuma bilgileri boş olamaz");
    }
}
