using FluentValidation;
using SiteYonetimSistemi.API.DTOs.Guvenlik;

namespace SiteYonetimSistemi.API.Validators
{
    public class PersonelCreateDtoValidator : AbstractValidator<PersonelCreateDto>
    {
        public PersonelCreateDtoValidator()
        {
            RuleFor(x => x.Ad)
                .NotEmpty()
                .WithMessage("Ad alanı boş olamaz.")
                .MaximumLength(100)
                .WithMessage("Ad en fazla 100 karakter olabilir.");

            RuleFor(x => x.Soyad)
                .NotEmpty()
                .WithMessage("Soyad alanı boş olamaz.")
                .MaximumLength(100)
                .WithMessage("Soyad en fazla 100 karakter olabilir.");

            RuleFor(x => x.TcKimlikNo)
                .NotEmpty()
                .WithMessage("TC Kimlik No boş olamaz.")
                .Length(11)
                .WithMessage("TC Kimlik No 11 hane olmalıdır.");

            RuleFor(x => x.Telefon)
                .NotEmpty()
                .WithMessage("Telefon alanı boş olamaz.")
                .MaximumLength(20)
                .WithMessage("Telefon numarası en fazla 20 karakter olabilir.");

            RuleFor(x => x.Gorev)
                .NotEmpty()
                .WithMessage("Görev alanı boş olamaz.")
                .MaximumLength(100)
                .WithMessage("Görev en fazla 100 karakter olabilir.");

            RuleFor(x => x.CalismaSaatleri)
                .MaximumLength(100)
                .WithMessage("Çalışma saatleri en fazla 100 karakter olabilir.");

            RuleFor(x => x.IseBaslamaTarihi)
                .NotEmpty()
                .WithMessage("İşe başlama tarihi belirtilmelidir.");
        }
    }
}
