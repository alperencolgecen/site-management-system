using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Guvenlik;

namespace SiteYonetimSistemi.API.Validators;

public class IzinTalepCreateDtoValidator : AbstractValidator<IzinTalepCreateDto>
{
    public IzinTalepCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("İzin talep bilgileri boş olamaz");
    }
}
