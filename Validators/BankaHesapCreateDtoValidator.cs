using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Muhasebe;

namespace SiteYonetimSistemi.API.Validators;

public class BankaHesapCreateDtoValidator : AbstractValidator<BankaHesapCreateDto>
{
    public BankaHesapCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Banka hesap bilgileri boş olamaz");
    }
}
