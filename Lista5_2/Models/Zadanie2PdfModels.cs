namespace Lista5_2.Models
{

    public record SignatureRequest(string Date, string Signature);
    public class Zadanie2PdfModels
    {
        public string Date { get; set; } = "";
        public string SignatureUrl { get; set; } = "";
    }   
}
