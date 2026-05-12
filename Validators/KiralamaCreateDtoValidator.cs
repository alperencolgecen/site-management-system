using FluentValidation;
using SiteYonetimSistemi.API.DTOs.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Validators
{
    public class KiralamaCreateDtoValidator : AbstractValidator<KiralamaCreateDto>
    {
        public KiralamaCreateDtoValidator()
        {
            RuleFor(x => x.BirimId)
                .NotEmpty()
                .WithMessage("Birim seçilmelidir.");

            RuleFor(x => x.SakinId)
                .NotEmpty()
                .WithMessage("Sakin seçilmelidir.");

            RuleFor(x => x.BaslangicTarihi)
                .NotEmpty()
                .WithMessage("Başlangıç tarihi belirtilmelidir.");

            RuleFor(x => x.BitisTarihi)
                .NotEmpty()
                .WithMessage("Bitiş tarihi belirtilmelidir.")
                .GreaterThan(x => x.BaslangicTarihi)
                .WithMessage("Bitiş tarihi, başlangıç tarihinden sonra olmalıdır.");

            RuleFor(x => x.KiraTutari)
                .GreaterThanOrEqualTo(0)
                .WithMessage("Kira tutarı negatif olamaz.");
        }
    }
}
