using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Muhasebe;

namespace SiteYonetimSistemi.API.Validators
{
    public class AidatTahakkukCreateDtoValidator : AbstractValidator<AidatTahakkukCreateDto>
    {
        public AidatTahakkukCreateDtoValidator()
        {
            RuleFor(x => x.BirimId)
                .NotEmpty()
                .WithMessage("Birim seçilmelidir.");

            RuleFor(x => x.Tutar)
                .GreaterThan(0)
                .WithMessage("Tutar 0'dan büyük olmalıdır.");

            RuleFor(x => x.TahakkukTarihi)
                .NotEmpty()
                .WithMessage("Tahakkuk tarihi belirtilmelidir.");

            RuleFor(x => x.SonOdemeTarihi)
                .NotEmpty()
                .WithMessage("Son ödeme tarihi belirtilmelidir.")
                .Must((dto, sonOdemeTarihi) => sonOdemeTarihi >= dto.TahakkukTarihi)
                .WithMessage("Son ödeme tarihi, tahakkuk tarihinden önce olamaz.");
        }
    }
}
