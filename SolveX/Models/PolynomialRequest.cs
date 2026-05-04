namespace SolveX.Models;

public class PolynomialRequest
{
    public double[] Coefficients { get; set; } = Array.Empty<double>();
    public double A { get; set; }
    public double B { get; set; }
    public double X0 { get; set; }
    public double Tolerance { get; set; } = 1e-6;
}
