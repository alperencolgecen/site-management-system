using System.Collections.Generic;

namespace SiteYonetimSistemi.API.Models.Base
{
    public class ApiResponse<T>
    {
        public T? Data { get; set; }
        public bool Success { get; set; }
        public string Message { get; set; } = string.Empty;
        public List<string> Errors { get; set; } = new List<string>();
        public int StatusCode { get; set; } = 200;

        public static ApiResponse<T> SuccessResult(T data, string message = "İşlem başarılı", int statusCode = 200)
        {
            return new ApiResponse<T> { Success = true, Data = data, Message = message, StatusCode = statusCode };
        }

        public static ApiResponse<T> ErrorResult(string message, List<string>? errors = null, int statusCode = 400)
        {
            return new ApiResponse<T> { Success = false, Message = message, Errors = errors ?? new List<string>(), StatusCode = statusCode };
        }
    }
}
