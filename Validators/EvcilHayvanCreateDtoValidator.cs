using FluentValidation;
using SiteYonetimSistemi.API.DTOs.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Validators;

public class EvcilHayvanCreateDtoValidator : AbstractValidator<EvcilHayvanCreateDto>
{
    public EvcilHayvanCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Evcil hayvan bilgileri boş olamaz");
    }
}
