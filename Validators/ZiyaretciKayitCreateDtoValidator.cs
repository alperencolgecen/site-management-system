using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Guvenlik;

namespace SiteYonetimSistemi.API.Validators;

public class ZiyaretciKayitCreateDtoValidator : AbstractValidator<ZiyaretciKayitCreateDto>
{
    public ZiyaretciKayitCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Ziyaretçi kayıt bilgileri boş olamaz");
    }
}
