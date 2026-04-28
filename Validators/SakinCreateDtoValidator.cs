using FluentValidation;
using SiteYonetimSistemi.API.DTOs.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Validators
{
    public class SakinCreateDtoValidator : AbstractValidator<SakinCreateDto>
    {
        public SakinCreateDtoValidator()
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
                .WithMessage("TC Kimlik No 11 hane olmalıdır.")
                .Must(BeValidTcKimlikNo)
                .WithMessage("Geçersiz TC Kimlik No formatı.");

            RuleFor(x => x.Eposta)
                .NotEmpty()
                .WithMessage("E-posta alanı boş olamaz.")
                .EmailAddress()
                .WithMessage("Geçersiz e-posta formatı.")
                .MaximumLength(150)
                .WithMessage("E-posta en fazla 150 karakter olabilir.");

            RuleFor(x => x.Telefon)
                .MaximumLength(20)
                .WithMessage("Telefon numarası en fazla 20 karakter olabilir.");
        }

        private bool BeValidTcKimlikNo(string tcKimlikNo)
        {
            if (string.IsNullOrEmpty(tcKimlikNo) || tcKimlikNo.Length != 11)
                return false;

            // Check if all characters are digits
            if (!tcKimlikNo.All(char.IsDigit))
                return false;

            // First digit cannot be 0
            if (tcKimlikNo[0] == '0')
                return false;

            // Basic checksum validation (Turkish ID algorithm)
            var digits = tcKimlikNo.Select(c => int.Parse(c.ToString())).ToArray();

            // 10th digit check
            int sumOfFirst10 = digits.Take(10).Sum();
            if (digits[10] != sumOfFirst10 % 10)
                return false;

            // 11th digit check
            int sumOfOdd = digits[0] + digits[2] + digits[4] + digits[6] + digits[8];
            int sumOfEven = digits[1] + digits[3] + digits[5] + digits[7];
            int tenthDigit = (sumOfOdd * 7 - sumOfEven) % 10;
            if (digits[9] != tenthDigit)
                return false;

            return true;
        }
    }
}
