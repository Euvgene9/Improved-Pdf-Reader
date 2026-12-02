using System.Security.Cryptography;
using IronPdf;
using Lista5_2.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Mvc.ViewEngines;
using Microsoft.AspNetCore.Mvc.ViewFeatures;

namespace Lista5_2.Controllers
{
    public class Lista4Controller(IWebHostEnvironment env, ICompositeViewEngine viewEngine) : Controller
    {
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Zadanie2Pdf([FromBody] SignatureRequest request)
        {
           if(string.IsNullOrEmpty(request?.Date) || string.IsNullOrEmpty(request?.Signature))
           {
                return BadRequest("Brak daty lub podpisu.");
           }

           string base64 = request.Signature.Split(',')[1];
           byte[] bytes = Convert.FromBase64String(base64);

           string hash = Convert.ToHexString(SHA256.HashData(bytes)).ToLower();
           string filename = $"{hash}.png";

           string folder = Path.Combine(env.WebRootPath, "signatures");

           Directory.CreateDirectory(folder);
           System.IO.File.WriteAllBytes(Path.Combine(folder, filename), bytes);

            var model = new Zadanie2PdfModels
            {
                Date = request.Date,
                SignatureUrl = $"signatures/{filename}"
            };

            string html = await RenderViewToStringAsync("Zadanie2PDF", model);

            var renderer = new ChromePdfRenderer();
            PdfDocument pdf = renderer.RenderHtmlAsPdf(html, env.WebRootPath);

            return File(pdf.BinaryData, "application/pdf", "SignatureDocument.pdf");
        }   

        private async Task<string> RenderViewToStringAsync(string viewName, object model)
        {
            ViewData.Model = model;

            ViewEngineResult viewResult = viewEngine.FindView(ControllerContext, viewName, isMainPage: true);

            if (!viewResult.Success)
            {
                throw new InvalidOperationException($"Nie można znaleźć widoku '{viewName}'.");
            }

            using var writer = new StringWriter();
            var viewContext = new ViewContext(ControllerContext, viewResult.View, ViewData, TempData, writer, new HtmlHelperOptions());
            await viewResult.View.RenderAsync(viewContext);
            return writer.ToString();
        }   



        public IActionResult Zadanie1()
        {
            return View();
        }

        public IActionResult Zadanie2()
        {
            return View();
        }
    }
}
