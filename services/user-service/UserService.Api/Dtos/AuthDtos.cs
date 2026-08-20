using System.ComponentModel.DataAnnotations;

namespace UserService.Api.Dtos;

public record RegisterDto(
    [Required, StringLength(80)] string Name,
    [Required, EmailAddress] string Email,
    [Required, MinLength(8)] string Password);

public record LoginDto(
    [Required, EmailAddress] string Email,
    [Required] string Password);
