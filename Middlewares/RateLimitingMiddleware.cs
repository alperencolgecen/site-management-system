using System.Collections.Concurrent;
using Microsoft.Extensions.Caching.Memory;

namespace SiteYonetimSistemi.API.Middlewares
{
    public class RateLimitingMiddleware
    {
        private readonly RequestDelegate _next;
        private readonly ILogger<RateLimitingMiddleware> _logger;
        private readonly IMemoryCache _cache;

        // Rate limit: 100 requests per minute per IP
        private const int MaxRequestsPerMinute = 100;
        private const int WindowSizeInSeconds = 60;

        public RateLimitingMiddleware(
            RequestDelegate next,
            ILogger<RateLimitingMiddleware> logger,
            IMemoryCache cache)
        {
            _next = next;
            _logger = logger;
            _cache = cache;
        }

        public async Task InvokeAsync(HttpContext context)
        {
            var clientIp = GetClientIpAddress(context);
            var cacheKey = $"rate_limit_{clientIp}";

            // Get or create request count data for this IP
            var requestData = _cache.GetOrCreate(cacheKey, entry =>
            {
                entry.AbsoluteExpirationRelativeToNow = TimeSpan.FromSeconds(WindowSizeInSeconds);
                return new RateLimitData
                {
                    RequestCount = 0,
                    WindowStart = DateTime.UtcNow
                };
            });

            if (requestData == null)
            {
                // Should not happen, but handle gracefully
                await _next(context);
                return;
            }

            // Check if we need to reset the window
            var windowEnd = requestData.WindowStart.AddSeconds(WindowSizeInSeconds);
            if (DateTime.UtcNow > windowEnd)
            {
                // Reset the counter for a new time window
                requestData = new RateLimitData
                {
                    RequestCount = 0,
                    WindowStart = DateTime.UtcNow
                };

                var cacheEntryOptions = new MemoryCacheEntryOptions()
                    .SetAbsoluteExpiration(TimeSpan.FromSeconds(WindowSizeInSeconds));
                _cache.Set(cacheKey, requestData, cacheEntryOptions);
            }

            // Increment request count
            requestData.RequestCount++;

            // Check if rate limit exceeded
            if (requestData.RequestCount > MaxRequestsPerMinute)
            {
                _logger.LogWarning("Rate limit exceeded for IP: {ClientIp}. Request count: {Count}",
                    clientIp, requestData.RequestCount);

                context.Response.StatusCode = StatusCodes.Status429TooManyRequests;
                context.Response.Headers["Retry-After"] = WindowSizeInSeconds.ToString();
                context.Response.ContentType = "application/json";

                var errorResponse = new
                {
                    Success = false,
                    Message = "Çok fazla istek gönderildi. Lütfen daha sonra tekrar deneyin.",
                    RetryAfterSeconds = WindowSizeInSeconds
                };

                await context.Response.WriteAsJsonAsync(errorResponse);
                return;
            }

            // Add rate limit headers to response
            context.Response.OnStarting(() =>
            {
                context.Response.Headers["X-RateLimit-Limit"] = MaxRequestsPerMinute.ToString();
                context.Response.Headers["X-RateLimit-Remaining"] = Math.Max(0, MaxRequestsPerMinute - requestData.RequestCount).ToString();
                context.Response.Headers["X-RateLimit-Reset"] = windowEnd.ToString("O");
                return Task.CompletedTask;
            });

            await _next(context);
        }

        private string GetClientIpAddress(HttpContext context)
        {
            // Check for forwarded headers (if behind proxy/load balancer)
            var forwardedFor = context.Request.Headers["X-Forwarded-For"].FirstOrDefault();
            if (!string.IsNullOrEmpty(forwardedFor))
            {
                var ips = forwardedFor.Split(',', StringSplitOptions.RemoveEmptyEntries);
                if (ips.Length > 0)
                    return ips[0].Trim();
            }

            // Check X-Real-IP header
            var realIp = context.Request.Headers["X-Real-IP"].FirstOrDefault();
            if (!string.IsNullOrEmpty(realIp))
                return realIp;

            // Fall back to connection remote IP
            return context.Connection.RemoteIpAddress?.ToString() ?? "unknown";
        }
    }

    /// <summary>
    /// Stores rate limiting data for a client
    /// </summary>
    public class RateLimitData
    {
        public int RequestCount { get; set; }
        public DateTime WindowStart { get; set; }
    }

    // Extension method for easier registration
    public static class RateLimitingMiddlewareExtensions
    {
        public static IApplicationBuilder UseRateLimiting(this IApplicationBuilder app)
        {
            return app.UseMiddleware<RateLimitingMiddleware>();
        }
    }
}
