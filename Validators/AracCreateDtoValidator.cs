using FluentValidation;
using SiteYonetimSistemi.API.DTOs.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Validators;

public class AracCreateDtoValidator : AbstractValidator<AracCreateDto>
{
    public AracCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Araç bilgileri boş olamaz");
    }
}
