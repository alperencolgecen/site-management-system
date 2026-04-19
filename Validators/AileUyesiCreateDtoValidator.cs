using FluentValidation;
using SiteYonetimSistemi.API.DTOs.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Validators;

public class AileUyesiCreateDtoValidator : AbstractValidator<AileUyesiCreateDto>
{
    public AileUyesiCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Aile üyesi bilgileri boş olamaz");
    }
}
