using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Iletisim;

namespace SiteYonetimSistemi.API.Validators;

public class BildirimLogCreateDtoValidator : AbstractValidator<BildirimLogCreateDto>
{
    public BildirimLogCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Bildirim log bilgileri boş olamaz");
    }
}
