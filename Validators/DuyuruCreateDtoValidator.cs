using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Iletisim;

namespace SiteYonetimSistemi.API.Validators;

public class DuyuruCreateDtoValidator : AbstractValidator<DuyuruCreateDto>
{
    public DuyuruCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Duyuru bilgileri boş olamaz");
    }
}
