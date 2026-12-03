
namespace EventManagement.Api.Models
{
    public class Booking
    {
        public int Id { get; set; }

        public int UserId { get; set; }

        public User User { get; set; } = null!;

        public int EventId { get; set; }

        public Event Event { get; set; } = null!;

        public DateTime BookingDate { get; set; } = DateTime.UtcNow;

        public string Status { get; set; } = "Confirmed";

        public string? CancellationReason { get; set; }
    }
}