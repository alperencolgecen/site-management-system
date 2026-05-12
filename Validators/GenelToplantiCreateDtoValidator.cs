using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Anket;

namespace SiteYonetimSistemi.API.Validators;

public class GenelToplantiCreateDtoValidator : AbstractValidator<GenelToplantiCreateDto>
{
    public GenelToplantiCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Genel toplantı bilgileri boş olamaz");
    }
}
