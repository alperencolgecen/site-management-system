using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Guvenlik;

namespace SiteYonetimSistemi.API.Validators;

public class VardiyaCreateDtoValidator : AbstractValidator<VardiyaCreateDto>
{
    public VardiyaCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Vardiya bilgileri boş olamaz");
    }
}
