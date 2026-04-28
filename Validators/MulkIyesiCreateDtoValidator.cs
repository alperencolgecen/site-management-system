using FluentValidation;
using SiteYonetimSistemi.API.DTOs.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Validators;

public class MulkIyesiCreateDtoValidator : AbstractValidator<MulkIyesiCreateDto>
{
    public MulkIyesiCreateDtoValidator()
    {
        RuleFor(x => x)
            .NotNull()
            .WithMessage("Mülk iyesi bilgileri boş olamaz");
    }
}
