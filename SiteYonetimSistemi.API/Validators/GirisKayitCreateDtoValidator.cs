using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Guvenlik;

namespace SiteYonetimSistemi.API.Validators;

public class GirisKayitCreateDtoValidator : AbstractValidator<GirisKayitCreateDto>
{
    public GirisKayitCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Giriş kayıt bilgileri boş olamaz");
    }
}
