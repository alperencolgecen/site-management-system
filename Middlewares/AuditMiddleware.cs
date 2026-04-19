using System.Security.Claims;
using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Data;
using SiteYonetimSistemi.API.Models.Sistem;

namespace SiteYonetimSistemi.API.Middlewares
{
    public class AuditMiddleware
    {
        private readonly RequestDelegate _next;
        private readonly ILogger<AuditMiddleware> _logger;

        public AuditMiddleware(RequestDelegate next, ILogger<AuditMiddleware> logger)
        {
            _next = next;
            _logger = logger;
        }

        public async Task InvokeAsync(HttpContext context)
        {
            // Only process write operations (POST, PUT, DELETE, PATCH)
            var httpMethod = context.Request.Method;
            if (IsWriteOperation(httpMethod))
            {
                // Store original request body for potential logging
                var originalBody = context.Response.Body;
                using var responseBody = new MemoryStream();
                context.Response.Body = responseBody;

                await _next(context);

                // Log the audit entry after the request is processed
                await LogAuditEntryAsync(context, httpMethod);

                // Copy response back to original stream
                responseBody.Seek(0, SeekOrigin.Begin);
                await responseBody.CopyToAsync(originalBody);
            }
            else
            {
                await _next(context);
            }
        }

        private bool IsWriteOperation(string httpMethod)
        {
            return httpMethod.Equals("POST", StringComparison.OrdinalIgnoreCase) ||
                   httpMethod.Equals("PUT", StringComparison.OrdinalIgnoreCase) ||
                   httpMethod.Equals("DELETE", StringComparison.OrdinalIgnoreCase) ||
                   httpMethod.Equals("PATCH", StringComparison.OrdinalIgnoreCase);
        }

        private async Task LogAuditEntryAsync(HttpContext context, string httpMethod)
        {
            try
            {
                // Get user ID from JWT claims
                var userId = GetUserIdFromClaims(context.User);
                if (userId == null)
                {
                    _logger.LogWarning("AuditMiddleware: Could not extract user ID from claims");
                    return;
                }

                // Extract controller name from route
                var controllerName = GetControllerName(context);
                if (string.IsNullOrEmpty(controllerName))
                {
                    controllerName = "Bilinmiyor";
                }

                // Map HTTP method to action type
                var action = MapHttpMethodToAction(httpMethod);

                // Get IP address
                var ipAddress = GetClientIpAddress(context);

                // Create scope to access DbContext
                using var scope = context.RequestServices.CreateScope();
                var dbContext = scope.ServiceProvider.GetRequiredService<AppDbContext>();

                // Create audit log entry
                var auditLog = new DenetimLog
                {
                    KullaniciId = userId.Value,
                    Eylem = action,
                    VarlikAd = controllerName,
                    IpAdresi = ipAddress,
                    ZamanDamgasi = DateTime.Now,
                    // Extract ID from route if available
                    VarlikId = context.Request.RouteValues["id"]?.ToString()
                };

                dbContext.DenetimLoglari.Add(auditLog);
                await dbContext.SaveChangesAsync();

                _logger.LogInformation("Audit log created: User {UserId} performed {Action} on {Entity} from IP {Ip}",
                    userId, action, controllerName, ipAddress);
            }
            catch (Exception ex)
            {
                // Don't fail the request if audit logging fails
                _logger.LogError(ex, "Failed to create audit log entry");
            }
        }

        private int? GetUserIdFromClaims(ClaimsPrincipal user)
        {
            if (user?.Identity?.IsAuthenticated != true)
                return null;

            var userIdClaim = user.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (int.TryParse(userIdClaim, out int userId))
                return userId;

            // Try alternative claim types
            userIdClaim = user.FindFirst("sub")?.Value;
            if (int.TryParse(userIdClaim, out userId))
                return userId;

            return null;
        }

        private string GetControllerName(HttpContext context)
        {
            // Try to get from route values
            var controller = context.Request.RouteValues["controller"]?.ToString();
            if (!string.IsNullOrEmpty(controller))
            {
                // Remove "Controller" suffix if present
                if (controller.EndsWith("Controller", StringComparison.OrdinalIgnoreCase))
                {
                    controller = controller.Substring(0, controller.Length - "Controller".Length);
                }
                return controller;
            }

            // Fallback: try to extract from path
            var path = context.Request.Path.Value;
            if (!string.IsNullOrEmpty(path))
            {
                var segments = path.Split('/', StringSplitOptions.RemoveEmptyEntries);
                if (segments.Length >= 2 && segments[0].Equals("api", StringComparison.OrdinalIgnoreCase))
                {
                    return segments[1];
                }
            }

            return "Bilinmiyor";
        }

        private string MapHttpMethodToAction(string httpMethod)
        {
            return httpMethod.ToUpperInvariant() switch
            {
                "POST" => "Olustur",
                "PUT" => "Guncelle",
                "PATCH" => "Guncelle",
                "DELETE" => "Sil",
                _ => httpMethod
            };
        }

        private string GetClientIpAddress(HttpContext context)
        {
            // Check for forwarded headers (if behind proxy/load balancer)
            var forwardedFor = context.Request.Headers["X-Forwarded-For"].FirstOrDefault();
            if (!string.IsNullOrEmpty(forwardedFor))
            {
                // Take the first IP if multiple are present
                var ips = forwardedFor.Split(',', StringSplitOptions.RemoveEmptyEntries);
                if (ips.Length > 0)
                    return ips[0].Trim();
            }

            // Check X-Real-IP header
            var realIp = context.Request.Headers["X-Real-IP"].FirstOrDefault();
            if (!string.IsNullOrEmpty(realIp))
                return realIp;

            // Fall back to connection remote IP
            return context.Connection.RemoteIpAddress?.ToString() ?? "Bilinmiyor";
        }
    }

    // Extension method for easier registration
    public static class AuditMiddlewareExtensions
    {
        public static IApplicationBuilder UseAuditLogging(this IApplicationBuilder app)
        {
            return app.UseMiddleware<AuditMiddleware>();
        }
    }
}
