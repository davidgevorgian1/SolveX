using Microsoft.AspNetCore.Mvc;
using SolveX.Models;
using SolveX.Services;

namespace SolveX.Controllers;

[ApiController]
[Route("api/[controller]")]
public class NumericalController : ControllerBase
{
    private readonly BisectionService _bisection = new();
    private readonly NewtonService _newton = new();

    [HttpPost("bisection")]
    public IActionResult Bisection([FromBody] PolynomialRequest req)
    {
        if (req.Coefficients == null || req.Coefficients.Length == 0)
            return BadRequest("Polynomial coefficients are required.");
        return Ok(_bisection.Solve(req.Coefficients, req.A, req.B, req.Tolerance));
    }

    [HttpPost("newton")]
    public IActionResult Newton([FromBody] PolynomialRequest req)
    {
        if (req.Coefficients == null || req.Coefficients.Length == 0)
            return BadRequest("Polynomial coefficients are required.");
        return Ok(_newton.Solve(req.Coefficients, req.X0, req.Tolerance));
    }
}
