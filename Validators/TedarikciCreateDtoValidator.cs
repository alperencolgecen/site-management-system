using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Muhasebe;

namespace SiteYonetimSistemi.API.Validators;

public class TedarikciCreateDtoValidator : AbstractValidator<TedarikciCreateDto>
{
    public TedarikciCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Tedarikçi bilgileri boş olamaz");
    }
}
