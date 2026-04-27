using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Rezervasyon;

namespace SiteYonetimSistemi.API.Validators
{
    public class RezervasyonCreateDtoValidator : AbstractValidator<RezervasyonCreateDto>
    {
        public RezervasyonCreateDtoValidator()
        {
            RuleFor(x => x.TesisId)
                .NotEmpty()
                .WithMessage("Tesis seçilmelidir.");

            RuleFor(x => x.SakinId)
                .NotEmpty()
                .WithMessage("Sakin seçilmelidir.");

            RuleFor(x => x.RezervasyonTarihi)
                .NotEmpty()
                .WithMessage("Rezervasyon tarihi belirtilmelidir.");

            RuleFor(x => x.BaslangicSaati)
                .NotEmpty()
                .WithMessage("Başlangıç saati belirtilmelidir.");

            RuleFor(x => x.BitisSaati)
                .NotEmpty()
                .WithMessage("Bitiş saati belirtilmelidir.")
                .Must((dto, bitisSaati) => bitisSaati > dto.BaslangicSaati)
                .WithMessage("Bitiş saati, başlangıç saatinden sonra olmalıdır.");

            RuleFor(x => x.KisiSayisi)
                .GreaterThan(0)
                .WithMessage("Kişi sayısı en az 1 olmalıdır.");
        }
    }
}
