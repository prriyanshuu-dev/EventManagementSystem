using System.ComponentModel.DataAnnotations;

namespace EventManagement.Api.DTOs
{
    public class CreateBookingRequest
    {
        [Required]
        public int EventId { get; set; }
    }
}