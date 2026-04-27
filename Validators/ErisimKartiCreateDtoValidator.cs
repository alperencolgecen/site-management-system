using FluentValidation;
using SiteYonetimSistemi.API.DTOs.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Validators;

public class ErisimKartiCreateDtoValidator : AbstractValidator<ErisimKartiCreateDto>
{
    public ErisimKartiCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Erişim kartı bilgileri boş olamaz");
    }
}
