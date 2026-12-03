using System.Security.Claims;
using EventManagement.Api.Data;
using EventManagement.Api.DTOs;
using EventManagement.Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace EventManagement.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class EventsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public EventsController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllEvents()
        {
            var events = await _context.Events.ToListAsync();

            return Ok(events);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetEventById(int id)
        {
            var eventItem = await _context.Events.FindAsync(id);

            if (eventItem == null)
            {
                return NotFound(new { message = "Event not found." });
            }

            return Ok(eventItem);
        }

        [Authorize(Roles = "Event Organiser,Super Admin")]
        [HttpPost]
        public async Task<IActionResult> CreateEvent(CreateEventRequest request)
        {
            if (request.EndDate <= request.StartDate)
            {
                return BadRequest(new { message = "End date must be after start date." });
            }

            var organiserId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            var newEvent = new Event
            {
                Title = request.Title,
                Description = request.Description,
                Location = request.Location,
                StartDate = request.StartDate,
                EndDate = request.EndDate,
                Capacity = request.Capacity,
                OrganiserId = organiserId,
                Status = "Published",
            };

            _context.Events.Add(newEvent);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Event created successfully.", eventId = newEvent.Id });
        }

        [Authorize(Roles = "Event Organiser,Super Admin")]
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateEvent(int id, UpdateEventRequest request)
        {
            var eventItem = await _context.Events.FindAsync(id);

            if (eventItem == null)
            {
                return NotFound(new { message = "Event not found." });
            }

            if (
                eventItem.OrganiserId != int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!)
                && !User.IsInRole("Super Admin")
            )
            {
                return Forbid();
            }
            if (!new[] { "Draft", "Published", "Cancelled" }.Contains(request.Status))
            {
                return BadRequest(new { message = "Invalid event status." });
            }
            if (request.EndDate <= request.StartDate)
            {
                return BadRequest(new { message = "End date must be after start date." });
            }

            eventItem.Title = request.Title;
            eventItem.Description = request.Description;
            eventItem.Location = request.Location;
            eventItem.StartDate = request.StartDate;
            eventItem.EndDate = request.EndDate;
            eventItem.Capacity = request.Capacity;
            eventItem.Status = request.Status;

            await _context.SaveChangesAsync();

            return Ok(new { message = "Event updated successfully." });
        }

        [Authorize(Roles = "Event Organiser,Super Admin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteEvent(int id)
        {
            var eventItem = await _context.Events.FindAsync(id);

            if (eventItem == null)
            {
                return NotFound(new { message = "Event not found." });
            }

            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            if (eventItem.OrganiserId != userId && !User.IsInRole("Super Admin"))
            {
                return Forbid();
            }

            // Check whether this event has any booking records
            var hasBookings = await _context.Bookings.AnyAsync(b => b.EventId == id);

            if (hasBookings)
            {
                return Conflict(
                    new { message = "This event has booking history and cannot be deleted." }
                );
            }

            _context.Events.Remove(eventItem);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Event deleted successfully." });
        }
    }
}
