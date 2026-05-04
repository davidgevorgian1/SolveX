using Microsoft.AspNetCore.Mvc;
using SolveX.Models;
using SolveX.Services;

namespace SolveX.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MatrixController : ControllerBase
{
    private readonly GaussianService _gaussian = new();
    private readonly MatrixInverseService _inverse = new();
    private readonly EigenvalueService _eigen = new();

    [HttpPost("solve")]
    public IActionResult Solve([FromBody] MatrixRequest req)
    {
        if (req.Matrix == null || req.Matrix.Length < 2)
            return BadRequest("Matrix must have at least 2 rows.");
        int n = req.Matrix.Length;
        foreach (var row in req.Matrix)
            if (row.Length != n + 1)
                return BadRequest($"Each row must have {n + 1} values (including b).");
        return Ok(_gaussian.Solve(req.Matrix));
    }

    [HttpPost("inverse")]
    public IActionResult Inverse([FromBody] MatrixRequest req)
    {
        if (req.Matrix == null || req.Matrix.Length < 2)
            return BadRequest("Matrix must have at least 2 rows.");
        int n = req.Matrix.Length;
        foreach (var row in req.Matrix)
            if (row.Length != n)
                return BadRequest($"Matrix must be square ({n}×{n}).");
        return Ok(_inverse.Solve(req.Matrix));
    }

    [HttpPost("eigenvalues")]
    public IActionResult Eigenvalues([FromBody] MatrixRequest req)
    {
        if (req.Matrix == null || req.Matrix.Length != 2)
            return BadRequest("Currently only 2×2 matrices are supported.");
        return Ok(_eigen.Solve(req.Matrix));
    }
}
