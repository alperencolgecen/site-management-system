using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Rezervasyon;

namespace SiteYonetimSistemi.API.Validators;

public class UyelikPaketCreateDtoValidator : AbstractValidator<UyelikPaketCreateDto>
{
    public UyelikPaketCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Üyelik paket bilgileri boş olamaz");
    }
}
