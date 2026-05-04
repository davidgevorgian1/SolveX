using SolveX.Models;

namespace SolveX.Services;

public class BisectionService
{
    // coefficients[i] = coefficient of x^i  →  f(x) = c0 + c1*x + c2*x² + ...
    public List<SolutionStep> Solve(double[] coefficients, double a, double b, double tolerance, int maxIter = 50)
    {
        var steps = new List<SolutionStep>();

        double fa = Eval(coefficients, a);
        double fb = Eval(coefficients, b);

        steps.Add(new SolutionStep
        {
            Type = "initial",
            Label = $"Interval: [{a}, {b}]   f({a}) = {fa:0.######}   f({b}) = {fb:0.######}"
        });

        if (fa * fb > 0)
        {
            steps.Add(new SolutionStep
            {
                Type = "error",
                Label = "f(a) and f(b) have the same sign — no root is guaranteed in this interval. Try a different interval."
            });
            return steps;
        }

        double mid = a;
        for (int i = 1; i <= maxIter; i++)
        {
            mid = (a + b) / 2.0;
            double fm = Eval(coefficients, mid);

            steps.Add(new SolutionStep
            {
                Type = i == 1 ? "eliminate" : "backsub",
                Label = $"Iteration {i}:  a={a:0.######}  b={b:0.######}  mid={mid:0.######}  f(mid)={fm:0.######}"
            });

            if (Math.Abs(fm) < tolerance || (b - a) / 2 < tolerance) break;

            if (fa * fm < 0) { b = mid; fb = fm; }
            else { a = mid; fa = fm; }
        }

        steps.Add(new SolutionStep
        {
            Type = "solution",
            Label = "Root found",
            Solution = new Dictionary<string, double> { ["Root (x)"] = Math.Round(mid, 8) }
        });

        return steps;
    }

    private static double Eval(double[] coef, double x)
    {
        double result = 0, power = 1;
        foreach (var c in coef) { result += c * power; power *= x; }
        return result;
    }
}
