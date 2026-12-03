
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace EventManagement.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TestController : ControllerBase
    {
        [HttpGet("public")]
        public IActionResult Public()
        {
            return Ok(new
            {
                message = "This endpoint is public."
            });
        }

        [Authorize]
        [HttpGet("protected")]
        public IActionResult Protected()
        {
            return Ok(new
            {
                message = "JWT authentication successful!",
                user = User.Identity?.Name,
                role = User.Claims
                    .FirstOrDefault(c => c.Type == System.Security.Claims.ClaimTypes.Role)?.Value
            });
        }
    }
}
