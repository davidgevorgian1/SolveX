using SolveX.Models;

namespace SolveX.Services;

public class EigenvalueService
{
    public List<SolutionStep> Solve(double[][] input)
    {
        var steps = new List<SolutionStep>();
        int n = input.Length;

        if (n != 2)
        {
            steps.Add(new SolutionStep
            {
                Type = "error",
                Label = "Currently only 2×2 matrices are supported for eigenvalue computation."
            });
            return steps;
        }

        double a = input[0][0], b = input[0][1];
        double c = input[1][0], d = input[1][1];

        steps.Add(new SolutionStep
        {
            Type = "initial",
            Label = "Given 2×2 matrix A",
            Matrix = Clone(input)
        });

        // Characteristic polynomial: λ² - tr(A)λ + det(A) = 0
        double trace = a + d;
        double det = a * d - b * c;
        steps.Add(new SolutionStep
        {
            Type = "eliminate",
            Label = $"Characteristic equation: λ² − tr(A)·λ + det(A) = 0\n" +
                    $"tr(A) = {a} + {d} = {trace},   det(A) = ({a})({d}) − ({b})({c}) = {det}\n" +
                    $"→  λ² − ({trace})λ + ({det}) = 0"
        });

        double discriminant = trace * trace - 4 * det;
        steps.Add(new SolutionStep
        {
            Type = "eliminate",
            Label = $"Discriminant = tr(A)² − 4·det(A) = {trace * trace} − {4 * det} = {discriminant}"
        });

        var solution = new Dictionary<string, double>();

        if (discriminant < 0)
        {
            double realPart = trace / 2;
            double imagPart = Math.Sqrt(-discriminant) / 2;
            steps.Add(new SolutionStep
            {
                Type = "solution",
                Label = $"Complex eigenvalues: λ₁ = {realPart:0.####} + {imagPart:0.####}i,  λ₂ = {realPart:0.####} − {imagPart:0.####}i"
            });
            solution["λ₁ (real)"] = Math.Round(realPart, 6);
            solution["λ₁ (imag)"] = Math.Round(imagPart, 6);
        }
        else
        {
            double lambda1 = (trace + Math.Sqrt(discriminant)) / 2;
            double lambda2 = (trace - Math.Sqrt(discriminant)) / 2;
            solution["λ₁"] = Math.Round(lambda1, 6);
            solution["λ₂"] = Math.Round(lambda2, 6);

            steps.Add(new SolutionStep
            {
                Type = "solution",
                Label = $"Real eigenvalues found",
                Solution = solution
            });
        }

        if (solution.ContainsKey("λ₁") && solution.ContainsKey("λ₂"))
        {
            steps[^1].Solution = solution;
        }

        return steps;
    }

    private static double[][] Clone(double[][] src) =>
        src.Select(r => (double[])r.Clone()).ToArray();
}
