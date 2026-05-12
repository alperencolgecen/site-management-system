using FluentValidation;
using SiteYonetimSistemi.API.DTOs.AkilliBina;

namespace SiteYonetimSistemi.API.Validators;

public class IOTUyariCreateDtoValidator : AbstractValidator<IOTUyariCreateDto>
{
    public IOTUyariCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("IOT Uyarı bilgileri boş olamaz");
    }
}
