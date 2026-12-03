using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using EventManagement.Api.Data;
using System.Security.Claims;

namespace EventManagement.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles = "Super Admin,Event Organiser")]
    public class DashboardController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public DashboardController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet("summary")]
        public async Task<IActionResult> GetSummary()
        {
            var userId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier)!
            );

            var eventsQuery = _context.Events.AsQueryable();

            if (!User.IsInRole("Super Admin"))
            {
                eventsQuery = eventsQuery.Where(e => e.OrganiserId == userId);
            }

            var eventIds = eventsQuery.Select(e => e.Id);

            var bookingsQuery = _context.Bookings
                .Where(b => eventIds.Contains(b.EventId));

            var totalEvents = await eventsQuery.CountAsync();

            var totalBookings = await bookingsQuery.CountAsync();

            var confirmedBookings = await bookingsQuery
                .CountAsync(b => b.Status == "Confirmed");

            var cancelledBookings = await bookingsQuery
                .CountAsync(b => b.Status == "Cancelled");

            return Ok(new
            {
                totalEvents,
                totalBookings,
                confirmedBookings,
                cancelledBookings
            });
        }
    }
}