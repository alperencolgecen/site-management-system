using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Operasyonel;

namespace SiteYonetimSistemi.API.Validators;

public class KayipBuluntuCreateDtoValidator : AbstractValidator<KayipBuluntuCreateDto>
{
    public KayipBuluntuCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Kayıp buluntu bilgileri boş olamaz");
    }
}
