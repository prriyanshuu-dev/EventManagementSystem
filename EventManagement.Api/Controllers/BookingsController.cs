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
    [Authorize]
    public class BookingsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public BookingsController(ApplicationDbContext context)
        {
            _context = context;
        }

        [Authorize(Roles = "Participant")]
        [HttpPost]
        public async Task<IActionResult> CreateBooking(CreateBookingRequest request)
        {
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
            using var transaction = await _context.Database.BeginTransactionAsync(
                System.Data.IsolationLevel.Serializable
            );
            var eventItem = await _context.Events.FindAsync(request.EventId);

            if (eventItem == null)
            {
                return NotFound(new { message = "Event not found." });
            }

            if (eventItem.Status != "Published")
            {
                return BadRequest(new { message = "Event is not available." });
            }

            var existingBooking = await _context.Bookings.AnyAsync(b =>
                b.UserId == userId && b.EventId == request.EventId && b.Status == "Confirmed"
            );

            if (existingBooking)
            {
                return Conflict(new { message = "You have already booked this event." });
            }

            var bookedCount = await _context.Bookings.CountAsync(b =>
                b.EventId == request.EventId && b.Status == "Confirmed"
            );

            if (bookedCount >= eventItem.Capacity)
            {
                return BadRequest(new { message = "Event is fully booked." });
            }

            var booking = new Booking
            {
                UserId = userId,
                EventId = request.EventId,
                Status = "Confirmed",
            };

            _context.Bookings.Add(booking);
            await _context.SaveChangesAsync();
            await transaction.CommitAsync();

            return Ok(new { message = "Booking successful.", bookingId = booking.Id });
        }

        [Authorize(Roles = "Participant")]
        [HttpPut("cancel/{id}")]
        public async Task<IActionResult> CancelBooking(
        int id, CancelBookingRequest request)
        {
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            var booking = await _context.Bookings.FindAsync(id);

            if (booking == null)
                return NotFound(new { message = "Booking not found." });

            if (booking.UserId != userId)
                return Forbid();

            if (booking.Status == "Cancelled")
                return BadRequest(new { message = "Booking is already cancelled." });

            booking.Status = "Cancelled";
            booking.CancellationReason = request.CancellationReason;

            await _context.SaveChangesAsync();

            return Ok(new { message = "Booking cancelled successfully." });
        }

        [Authorize(Roles = "Participant")]
        [HttpGet("my-bookings")]
        public async Task<IActionResult> GetMyBookings()
        {
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            var bookings = await _context
                .Bookings.Include(b => b.Event)
                .Where(b => b.UserId == userId)
                .Select(b => new
                {
                    b.Id,
                    b.EventId,
                    EventTitle = b.Event.Title,
                    b.Event.Location,
                    b.BookingDate,
                    b.Status,
                })
                .ToListAsync();

            return Ok(bookings);
        }
    }
}
