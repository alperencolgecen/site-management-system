using FluentValidation;
using SiteYonetimSistemi.API.DTOs.SiteYapisi;

namespace SiteYonetimSistemi.API.Validators
{
    public class SiteCreateDtoValidator : AbstractValidator<SiteCreateDto>
    {
        public SiteCreateDtoValidator()
        {
            RuleFor(x => x.SiteAdi)
                .NotEmpty()
                .WithMessage("Site adı boş olamaz.")
                .MaximumLength(200)
                .WithMessage("Site adı en fazla 200 karakter olabilir.");

            RuleFor(x => x.VergiNumarasi)
                .MaximumLength(20)
                .WithMessage("Vergi numarası en fazla 20 karakter olabilir.");
        }
    }
}
