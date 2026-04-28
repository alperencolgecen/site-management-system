using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Operasyonel;

namespace SiteYonetimSistemi.API.Validators;

public class SosyalEtkinlikCreateDtoValidator : AbstractValidator<SosyalEtkinlikCreateDto>
{
    public SosyalEtkinlikCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Sosyal etkinlik bilgileri boş olamaz");
    }
}
