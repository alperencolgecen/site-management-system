using FluentValidation;
using SiteYonetimSistemi.API.DTOs.AkilliBina;

namespace SiteYonetimSistemi.API.Validators;

public class IOTCihazCreateDtoValidator : AbstractValidator<IOTCihazCreateDto>
{
    public IOTCihazCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("IOT Cihaz bilgileri boş olamaz");
    }
}
