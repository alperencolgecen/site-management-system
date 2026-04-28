using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Muhasebe;

namespace SiteYonetimSistemi.API.Validators;

public class HukukiTakipCreateDtoValidator : AbstractValidator<HukukiTakipCreateDto>
{
    public HukukiTakipCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Hukuki takip bilgileri boş olamaz");
    }
}
