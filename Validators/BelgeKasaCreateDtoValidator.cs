using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Operasyonel;

namespace SiteYonetimSistemi.API.Validators;

public class BelgeKasaCreateDtoValidator : AbstractValidator<BelgeKasaCreateDto>
{
    public BelgeKasaCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Belge kasa bilgileri boş olamaz");
    }
}
