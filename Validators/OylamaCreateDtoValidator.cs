using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Anket;

namespace SiteYonetimSistemi.API.Validators;

public class OylamaCreateDtoValidator : AbstractValidator<OylamaCreateDto>
{
    public OylamaCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Oylama bilgileri boş olamaz");
    }
}
