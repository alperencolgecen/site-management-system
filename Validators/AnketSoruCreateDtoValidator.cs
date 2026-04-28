using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Anket;

namespace SiteYonetimSistemi.API.Validators;

public class AnketSoruCreateDtoValidator : AbstractValidator<AnketSoruCreateDto>
{
    public AnketSoruCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Anket soru bilgileri boş olamaz");
    }
}
