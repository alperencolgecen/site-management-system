using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Iletisim;

namespace SiteYonetimSistemi.API.Validators;

public class MesajCreateDtoValidator : AbstractValidator<MesajCreateDto>
{
    public MesajCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Mesaj bilgileri boş olamaz");
    }
}
