using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using SiteYonetimSistemi.API.DTOs.SiteYapisi;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Services.Interfaces;

namespace SiteYonetimSistemi.API.Controllers.SiteYapisi
{
    [ApiController]
    [Route("api/v1/[controller]")]
    [Authorize]
    public class OtoparkAlanlariController : ControllerBase
    {
        private readonly IOtoparkAlaniService _otoparkAlaniService;

        public OtoparkAlanlariController(IOtoparkAlaniService otoparkAlaniService)
        {
            _otoparkAlaniService = otoparkAlaniService;
        }

        [HttpGet]
        [ProducesResponseType(typeof(ApiResponse<IEnumerable<OtoparkAlaniResponseDto>>), StatusCodes.Status200OK)]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status401Unauthorized)]
        public async Task<IActionResult> GetAll()
        {
            var result = await _otoparkAlaniService.GetAllAsync();
            return StatusCode(result.StatusCode, result);
        }

        [HttpGet("{id}")]
        [ProducesResponseType(typeof(ApiResponse<OtoparkAlaniResponseDto>), StatusCodes.Status200OK)]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status404NotFound)]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status401Unauthorized)]
        public async Task<IActionResult> GetById(int id)
        {
            var result = await _otoparkAlaniService.GetByIdAsync(id);
            return StatusCode(result.StatusCode, result);
        }

        [HttpPost]
        [Authorize(Roles = "Admin,YonetimKurulu")]
        [ProducesResponseType(typeof(ApiResponse<OtoparkAlaniResponseDto>), StatusCodes.Status201Created)]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status400BadRequest)]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status403Forbidden)]
        public async Task<IActionResult> Create([FromBody] OtoparkAlaniCreateDto dto)
        {
            var result = await _otoparkAlaniService.CreateAsync(dto);
            return StatusCode(result.StatusCode, result);
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin,YonetimKurulu")]
        [ProducesResponseType(typeof(ApiResponse<OtoparkAlaniResponseDto>), StatusCodes.Status200OK)]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status404NotFound)]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status400BadRequest)]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status403Forbidden)]
        public async Task<IActionResult> Update(int id, [FromBody] OtoparkAlaniUpdateDto dto)
        {
            var result = await _otoparkAlaniService.UpdateAsync(id, dto);
            return StatusCode(result.StatusCode, result);
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin,YonetimKurulu")]
        [ProducesResponseType(typeof(ApiResponse<bool>), StatusCodes.Status200OK)]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status404NotFound)]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status403Forbidden)]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await _otoparkAlaniService.DeleteAsync(id);
            return StatusCode(result.StatusCode, result);
        }
    }
}
