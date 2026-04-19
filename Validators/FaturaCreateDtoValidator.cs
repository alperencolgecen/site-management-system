using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Muhasebe;

namespace SiteYonetimSistemi.API.Validators;

public class FaturaCreateDtoValidator : AbstractValidator<FaturaCreateDto>
{
    public FaturaCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Fatura bilgileri boş olamaz");
    }
}
