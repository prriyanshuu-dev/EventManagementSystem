
using System.ComponentModel.DataAnnotations;
using EventManagement.Api.Models;

namespace EventManagement.Tests;

public class EventValidationTests
{
    [Fact]
    public void Event_WithValidCapacity_ShouldPassValidation()
    {
        // Arrange
        var eventModel = new Event
        {
            Title = "Tech Conference",
            Description = "Technology event",
            Location = "Bhopal",
            Capacity = 100
        };

        // Act
        var results = new List<ValidationResult>();

        var isValid = Validator.TryValidateObject(
            eventModel,
            new ValidationContext(eventModel),
            results,
            true
        );

        // Assert
        Assert.True(isValid);
    }

    [Fact]
    public void Event_WithZeroCapacity_ShouldFailValidation()
    {
        // Arrange
        var eventModel = new Event
        {
            Title = "Tech Conference",
            Description = "Technology event",
            Location = "Bhopal",
            Capacity = 0
        };

        // Act
        var results = new List<ValidationResult>();

        var isValid = Validator.TryValidateObject(
            eventModel,
            new ValidationContext(eventModel),
            results,
            true
        );

        // Assert
        Assert.False(isValid);
    }

    [Fact]
    public void Event_WithCapacityAbove10000_ShouldFailValidation()
    {
        // Arrange
        var eventModel = new Event
        {
            Title = "Tech Conference",
            Description = "Technology event",
            Location = "Bhopal",
            Capacity = 10001
        };

        // Act
        var results = new List<ValidationResult>();

        var isValid = Validator.TryValidateObject(
            eventModel,
            new ValidationContext(eventModel),
            results,
            true
        );

        // Assert
        Assert.False(isValid);
    }
}
