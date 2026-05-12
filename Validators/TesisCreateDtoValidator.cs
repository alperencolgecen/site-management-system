using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Rezervasyon;

namespace SiteYonetimSistemi.API.Validators;

public class TesisCreateDtoValidator : AbstractValidator<TesisCreateDto>
{
    public TesisCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Tesis bilgileri boş olamaz");
    }
}
