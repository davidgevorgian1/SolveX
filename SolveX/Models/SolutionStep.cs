namespace SolveX.Models;

public class SolutionStep
{
    public string Type { get; set; } = "";
    public string Label { get; set; } = "";
    public double[][]? Matrix { get; set; }
    public int? HighlightRow { get; set; }
    public int? HighlightRow2 { get; set; }
    public Dictionary<string, double>? Solution { get; set; }
}
