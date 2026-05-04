using SolveX.Models;

namespace SolveX.Services;

public class NewtonService
{
    public List<SolutionStep> Solve(double[] coefficients, double x0, double tolerance, int maxIter = 50)
    {
        var steps = new List<SolutionStep>();

        steps.Add(new SolutionStep
        {
            Type = "initial",
            Label = $"Newton's Method — Starting point: x₀ = {x0}   Tolerance: {tolerance}"
        });

        double x = x0;
        for (int i = 0; i < maxIter; i++)
        {
            double fx = Eval(coefficients, x);
            double fpx = EvalDerivative(coefficients, x);

            if (Math.Abs(fpx) < 1e-12)
            {
                steps.Add(new SolutionStep
                {
                    Type = "error",
                    Label = $"Derivative f'(x) ≈ 0 at x = {x:0.######} — method cannot continue."
                });
                return steps;
            }

            double xNew = x - fx / fpx;
            steps.Add(new SolutionStep
            {
                Type = i == 0 ? "eliminate" : "backsub",
                Label = $"Iteration {i + 1}:  x = {x:0.######}  f(x) = {fx:0.######}  f'(x) = {fpx:0.######}  x_new = {xNew:0.######}"
            });

            if (Math.Abs(xNew - x) < tolerance)
            {
                x = xNew;
                break;
            }
            x = xNew;
        }

        steps.Add(new SolutionStep
        {
            Type = "solution",
            Label = "Root found",
            Solution = new Dictionary<string, double> { ["Root (x)"] = Math.Round(x, 8) }
        });

        return steps;
    }

    private static double Eval(double[] coef, double x)
    {
        double result = 0, power = 1;
        foreach (var c in coef) { result += c * power; power *= x; }
        return result;
    }

    private static double EvalDerivative(double[] coef, double x)
    {
        double result = 0, power = 1;
        for (int i = 1; i < coef.Length; i++) { result += i * coef[i] * power; power *= x; }
        return result;
    }
}
