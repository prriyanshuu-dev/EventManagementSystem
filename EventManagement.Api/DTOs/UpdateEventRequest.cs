using System.ComponentModel.DataAnnotations;

namespace EventManagement.Api.DTOs
{
    public class UpdateEventRequest
    {
        [Required]
        [MaxLength(150)]
        public string Title { get; set; } = string.Empty;

        [Required]
        public string Description { get; set; } = string.Empty;

        [Required]
        public string Location { get; set; } = string.Empty;

        public DateTime StartDate { get; set; }

        public DateTime EndDate { get; set; }

        [Range(1, 10000)]
        public int Capacity { get; set; }

        public string Status { get; set; } = "Draft";
    }
}