using SolveX.Models;

namespace SolveX.Services;

public class MatrixInverseService
{
    public List<SolutionStep> Solve(double[][] input)
    {
        var steps = new List<SolutionStep>();
        int n = input.Length;

        // Build [A | I] augmented matrix
        double[][] m = new double[n][];
        for (int i = 0; i < n; i++)
        {
            m[i] = new double[2 * n];
            for (int j = 0; j < n; j++) m[i][j] = input[i][j];
            m[i][n + i] = 1.0; // identity part
        }

        steps.Add(new SolutionStep
        {
            Type = "initial",
            Label = "Augmented matrix [ A | I ] — we will transform this to [ I | A⁻¹ ]",
            Matrix = Clone(m)
        });

        // Forward elimination (Gauss-Jordan)
        for (int col = 0; col < n; col++)
        {
            // Partial pivot
            int pivotRow = col;
            for (int row = col + 1; row < n; row++)
                if (Math.Abs(m[row][col]) > Math.Abs(m[pivotRow][col]))
                    pivotRow = row;

            if (pivotRow != col)
            {
                (m[col], m[pivotRow]) = (m[pivotRow], m[col]);
                steps.Add(new SolutionStep
                {
                    Type = "swap",
                    Label = $"Swap R{col + 1} ↔ R{pivotRow + 1}",
                    Matrix = Clone(m),
                    HighlightRow = col,
                    HighlightRow2 = pivotRow
                });
            }

            if (Math.Abs(m[col][col]) < 1e-10)
            {
                steps.Add(new SolutionStep
                {
                    Type = "error",
                    Label = "Matrix is singular — the inverse does not exist."
                });
                return steps;
            }

            // Scale pivot row so diagonal = 1
            double scale = m[col][col];
            for (int k = 0; k < 2 * n; k++) m[col][k] /= scale;
            steps.Add(new SolutionStep
            {
                Type = "eliminate",
                Label = $"R{col + 1} = R{col + 1} ÷ {scale:0.####}   (make pivot = 1)",
                Matrix = Clone(m),
                HighlightRow = col
            });

            // Eliminate ALL other rows (not just below)
            for (int row = 0; row < n; row++)
            {
                if (row == col || Math.Abs(m[row][col]) < 1e-14) continue;
                double factor = m[row][col];
                for (int k = 0; k < 2 * n; k++) m[row][k] -= factor * m[col][k];

                string sign = factor >= 0 ? "−" : "+";
                steps.Add(new SolutionStep
                {
                    Type = "eliminate",
                    Label = $"R{row + 1} = R{row + 1} {sign} {Math.Abs(factor):0.####} × R{col + 1}",
                    Matrix = Clone(m),
                    HighlightRow = row
                });
            }
        }

        // Extract inverse (right half)
        var inverse = new double[n][];
        for (int i = 0; i < n; i++)
        {
            inverse[i] = new double[n];
            for (int j = 0; j < n; j++)
                inverse[i][j] = Math.Round(m[i][n + j], 6);
        }

        steps.Add(new SolutionStep
        {
            Type = "solution",
            Label = "Inverse matrix found (right half of the augmented matrix)",
            Matrix = inverse
        });

        return steps;
    }

    private static double[][] Clone(double[][] src) =>
        src.Select(r => (double[])r.Clone()).ToArray();
}
