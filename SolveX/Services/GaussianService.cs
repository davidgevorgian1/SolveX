using SolveX.Models;

namespace SolveX.Services;

public class GaussianService
{
    public List<SolutionStep> Solve(double[][] input)
    {
        var steps = new List<SolutionStep>();
        int n = input.Length;

        // Build working matrix (augmented: n rows x n+1 cols)
        double[][] m = Clone(input);

        steps.Add(new SolutionStep
        {
            Type = "initial",
            Label = "Initial augmented matrix",
            Matrix = Clone(m)
        });

        // Forward elimination with partial pivoting
        for (int col = 0; col < n; col++)
        {
            // Find pivot row (max absolute value in column)
            int pivotRow = col;
            for (int row = col + 1; row < n; row++)
                if (Math.Abs(m[row][col]) > Math.Abs(m[pivotRow][col]))
                    pivotRow = row;

            // Swap rows if needed
            if (pivotRow != col)
            {
                (m[col], m[pivotRow]) = (m[pivotRow], m[col]);
                steps.Add(new SolutionStep
                {
                    Type = "swap",
                    Label = $"Swap R{col + 1} ↔ R{pivotRow + 1}  (choose largest pivot in column {col + 1})",
                    Matrix = Clone(m),
                    HighlightRow = col,
                    HighlightRow2 = pivotRow
                });
            }

            // Check for singular matrix
            if (Math.Abs(m[col][col]) < 1e-10)
            {
                steps.Add(new SolutionStep
                {
                    Type = "error",
                    Label = "No unique solution — matrix is singular or system is inconsistent."
                });
                return steps;
            }

            // Eliminate rows below pivot
            for (int row = col + 1; row < n; row++)
            {
                double factor = m[row][col] / m[col][col];
                if (Math.Abs(factor) < 1e-14) continue;

                for (int k = col; k <= n; k++)
                    m[row][k] -= factor * m[col][k];

                string sign = factor >= 0 ? "−" : "+";
                double displayFactor = Math.Abs(factor);
                steps.Add(new SolutionStep
                {
                    Type = "eliminate",
                    Label = $"R{row + 1} = R{row + 1} {sign} {displayFactor:0.####} × R{col + 1}",
                    Matrix = Clone(m),
                    HighlightRow = row
                });
            }
        }

        // Back substitution
        double[] solution = new double[n];
        for (int row = n - 1; row >= 0; row--)
        {
            double sum = m[row][n];
            for (int k = row + 1; k < n; k++)
                sum -= m[row][k] * solution[k];

            solution[row] = sum / m[row][row];

            string varLabel = $"x{SubscriptNumber(row + 1)}";
            steps.Add(new SolutionStep
            {
                Type = "backsub",
                Label = $"{varLabel} = {solution[row]:0.####}",
                HighlightRow = row
            });
        }

        // Final solution
        var solutionDict = new Dictionary<string, double>();
        for (int i = 0; i < n; i++)
            solutionDict[$"x{SubscriptNumber(i + 1)}"] = Math.Round(solution[i], 6);

        steps.Add(new SolutionStep
        {
            Type = "solution",
            Label = "Solution found",
            Solution = solutionDict
        });

        return steps;
    }

    private static double[][] Clone(double[][] src)
    {
        return src.Select(row => (double[])row.Clone()).ToArray();
    }

    private static string SubscriptNumber(int n) => n switch
    {
        1 => "₁", 2 => "₂", 3 => "₃", 4 => "₄",
        5 => "₅", 6 => "₆", _ => n.ToString()
    };
}
